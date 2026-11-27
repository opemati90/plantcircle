// The auth email, as HTML and plain text. Table layout and inline styles, because mail clients
// ignore most CSS. Light only (color-scheme meta), so dark-mode clients don't invert the brand.
import { COPY, type Language } from './copy.ts';

const GREEN = '#155A37';
const INK = '#101412';
const MUTED = '#4A524C';
const PAGE = '#F4F5F3';
const TINT = '#E3EEE6';
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export type Rendered = { subject: string; html: string; text: string };

/** `link` is set only for the shared-link sign-up, which opens a Plan in the browser. */
export function renderAuthEmail(language: Language, code: string, link?: string): Rendered {
  const c = COPY[language];
  const subject = link ? c.webSubject : c.subject.replace('{code}', code);
  const heading = link ? c.webHeading : c.heading;
  const lead = link ? c.webLead : c.lead;

  const button = link
    ? `<tr><td style="padding:8px 0 28px">
        <a href="${escape(link)}" style="display:inline-block;background:${GREEN};color:#F4F8F5;font-family:${FONT};font-size:16px;font-weight:600;line-height:20px;text-decoration:none;padding:15px 28px;border-radius:999px">${escape(c.webButton)}</a>
      </td></tr>
      <tr><td style="font-family:${FONT};font-size:15px;line-height:22px;color:${MUTED};padding-bottom:12px">${escape(c.orCode)}</td></tr>`
    : '';

  const html = `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${PAGE}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escape(link ? lead : `${c.lead} ${c.expiry}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAGE}">
  <tr><td align="center" style="padding:40px 16px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px">
      <tr><td style="padding:0 8px 24px">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="vertical-align:middle"><img src="https://plantcircle.app/icon-192.png" width="36" height="36" alt="" style="display:block;border:0;border-radius:10px"></td>
          <td style="vertical-align:middle;padding-left:10px;font-family:${FONT};font-size:19px;font-weight:600;letter-spacing:-0.4px;color:${INK}">PlantCircle</td>
        </tr></table>
      </td></tr>
      <tr><td style="background:#FFFFFF;border-radius:24px;border:1px solid #E4E7E3;padding:40px 36px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr><td style="font-family:${FONT};font-size:28px;line-height:32px;font-weight:600;letter-spacing:-0.8px;color:${INK};padding-bottom:12px">${escape(heading)}</td></tr>
          <tr><td style="font-family:${FONT};font-size:17px;line-height:26px;color:${MUTED};padding-bottom:28px">${escape(lead)}</td></tr>
          ${button}
          <tr><td style="padding-bottom:20px">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
              <td align="center" style="background:${TINT};border-radius:16px;padding:22px 12px 22px 20px;font-family:${FONT};font-size:34px;line-height:40px;font-weight:600;letter-spacing:8px;white-space:nowrap;font-variant-numeric:tabular-nums;color:${INK}">${escape(code)}</td>
            </tr></table>
          </td></tr>
          <tr><td style="font-family:${FONT};font-size:15px;line-height:22px;color:${MUTED};padding-bottom:24px">${escape(c.expiry)}</td></tr>
          <tr><td style="border-top:1px solid #E4E7E3;padding-top:20px;font-family:${FONT};font-size:14px;line-height:21px;color:${MUTED}">${escape(c.ignore)}</td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:24px 8px 0;font-family:${FONT};font-size:13px;line-height:20px;color:#6A726C">
        ${escape(c.tagline)} <a href="https://plantcircle.app" style="color:${GREEN};text-decoration:none">plantcircle.app</a><br>${escape(c.why)}
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;

  const text = [
    heading,
    '',
    lead,
    ...(link ? ['', `${c.webButton}: ${link}`, '', c.orCode] : ['']),
    code,
    '',
    c.expiry,
    '',
    c.ignore,
    '',
    `${c.tagline} https://plantcircle.app`,
  ].join('\n');

  return { subject, html, text };
}
