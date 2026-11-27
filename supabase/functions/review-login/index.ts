// Sign-in for the App Store / Play review account. Reviewers can't receive the emailed code, so
// for one address (REVIEW_EMAIL) a fixed code (REVIEW_CODE) is accepted instead. Both are
// secrets on the Supabase project; with either unset, this function refuses everything.
// On a match it returns a one-time token hash the app exchanges for a session (verifyOtp).
// Misses are capped per network address (10 an hour) and overall (100 an hour), so the code
// can't be guessed and nobody can lock the reviewer out from elsewhere.
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'authorization, content-type, apikey, x-client-info',
  'access-control-allow-methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'content-type': 'application/json' },
  });

const MAX_MISSES_PER_IP = 10;
const MAX_MISSES_TOTAL = 100;

async function hashIp(req: Request): Promise<string> {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'unknown';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`review:${ip}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Compares in constant time, so timing says nothing about how much of the code was right. */
function same(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const reviewEmail = Deno.env.get('REVIEW_EMAIL')?.trim().toLowerCase();
  const reviewCode = Deno.env.get('REVIEW_CODE')?.trim();
  if (!reviewEmail || !reviewCode) return json({ error: 'invalid_code' }, 400);

  let body: { email?: unknown; code?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return json({ error: 'invalid_code' }, 400);
  }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';

  // Only the review address is ever checked or counted; anything else is just a wrong code.
  if (!same(email, reviewEmail)) return json({ error: 'invalid_code' }, 400);

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const ipHash = await hashIp(req);
  const [mine, all] = await Promise.all([
    admin
      .from('review_login_attempts')
      .select('id', { count: 'exact', head: true })
      .eq('ok', false)
      .eq('ip_hash', ipHash)
      .gte('at', since),
    admin
      .from('review_login_attempts')
      .select('id', { count: 'exact', head: true })
      .eq('ok', false)
      .gte('at', since),
  ]);
  if (mine.error || all.error) return json({ error: 'server' }, 500);
  if ((mine.count ?? 0) >= MAX_MISSES_PER_IP || (all.count ?? 0) >= MAX_MISSES_TOTAL) {
    return json({ error: 'rate_limited' }, 429);
  }

  const ok = same(code, reviewCode);
  // A miss that can't be recorded isn't checked at all: fail closed.
  const logged = await admin.from('review_login_attempts').insert({ ok, ip_hash: ipHash });
  if (logged.error) return json({ error: 'server' }, 500);
  if (!ok) return json({ error: 'invalid_code' }, 400);

  // The account is made on first use, already confirmed; later uses just sign in.
  const created = await admin.auth.admin.createUser({ email: reviewEmail, email_confirm: true });
  if (created.error && !/already|registered|exists/i.test(created.error.message)) {
    return json({ error: 'server' }, 500);
  }
  const link = await admin.auth.admin.generateLink({ type: 'magiclink', email: reviewEmail });
  const tokenHash = link.data?.properties?.hashed_token;
  if (link.error || !tokenHash) return json({ error: 'server' }, 500);
  return json({ token_hash: tokenHash });
});
