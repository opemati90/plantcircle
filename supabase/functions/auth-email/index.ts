// Supabase Auth "Send Email" hook: every auth email (sign-in codes, and the link a shared-Plan
// guest gets) is rendered here in the person's language and sent through Resend.
// Language: user_settings.language (kept in sync by the app), else the language the app sent
// with the sign-in request (user_metadata.locale, for people signing up), else English.
// Needs SEND_EMAIL_HOOK_SECRET (from the hook settings) and RESEND_API_KEY.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { Webhook } from 'npm:standardwebhooks@1.0.0';
import { isLanguage, type Language } from './copy.ts';
import { renderAuthEmail } from './render.ts';

const FROM = 'PlantCircle <hello@plantcircle.app>';

type HookPayload = {
  user: { id: string; email: string; user_metadata?: Record<string, unknown> };
  email_data: {
    token: string;
    token_hash: string;
    redirect_to: string;
    email_action_type: string;
    site_url: string;
  };
};

const fail = (status: number, message: string) =>
  new Response(JSON.stringify({ error: { http_code: status, message } }), {
    status,
    headers: { 'content-type': 'application/json' },
  });

/** The shared-link sign-up sends guests back to a Plan or Circle page in the browser. */
function webLink(data: HookPayload['email_data']): string | undefined {
  let target: URL;
  try {
    target = new URL(data.redirect_to);
  } catch {
    return undefined;
  }
  if (!/^\/(p|c)\//.test(target.pathname)) return undefined;
  const verify = new URL('/auth/v1/verify', Deno.env.get('SUPABASE_URL')!);
  verify.searchParams.set('token', data.token_hash);
  verify.searchParams.set('type', data.email_action_type);
  verify.searchParams.set('redirect_to', data.redirect_to);
  return verify.toString();
}

async function languageOf(user: HookPayload['user']): Promise<Language> {
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  const saved = await admin
    .from('user_settings')
    .select('language')
    .eq('user_id', user.id)
    .maybeSingle();
  const fromSettings = (saved.data as { language?: unknown } | null)?.language;
  if (isLanguage(fromSettings)) return fromSettings;
  const fromRequest = user.user_metadata?.locale;
  return isLanguage(fromRequest) ? fromRequest : 'en';
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return fail(405, 'method not allowed');
  const secret = Deno.env.get('SEND_EMAIL_HOOK_SECRET');
  const resendKey = Deno.env.get('RESEND_API_KEY');
  if (!secret || !resendKey) return fail(500, 'auth-email is not configured');

  const body = await req.text();
  let payload: HookPayload;
  try {
    const wh = new Webhook(secret.replace(/^v1,whsec_/, ''));
    payload = wh.verify(body, Object.fromEntries(req.headers)) as HookPayload;
  } catch {
    return fail(401, 'invalid signature');
  }

  const { user, email_data: data } = payload;
  const language = await languageOf(user);
  const email = renderAuthEmail(language, data.token, webLink(data));

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resendKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [user.email],
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  if (!sent.ok) {
    // Resend's own reason (never the key), so a refused send can be fixed without guessing.
    const reason = await sent
      .json()
      .then((j: { name?: string; message?: string }) => `${j.name ?? ''} ${j.message ?? ''}`.trim())
      .catch(() => '');
    console.error('resend refused', sent.status, reason);
    return fail(422, `email provider refused (${String(sent.status)}): ${reason}`.slice(0, 300));
  }
  return new Response('{}', { headers: { 'content-type': 'application/json' } });
});
