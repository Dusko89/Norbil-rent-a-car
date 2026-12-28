// Turns the content of an email into HTML and plain text. Both come from the same content, so
// they can never say different things. Styles are inline and the layout is simple on purpose:
// mail programs ignore most modern CSS, and there are no images or tracking.

import { company, contact } from '@/data/company'

export type EmailRow = readonly [label: string, value: string]

export type EmailContent = {
  readonly lang: string
  readonly subject: string
  readonly before: readonly string[]
  // The one sentence that must not be missed.
  readonly important?: string
  readonly table?: { readonly title: string; readonly rows: readonly EmailRow[] }
  readonly after: readonly string[]
  readonly signature?: string
}

export type Email = { readonly subject: string; readonly html: string; readonly text: string }

// The day palette from tokens.css; mail programs do not support CSS variables.
const color = { page: '#fff8eb', card: '#fffdf6', title: '#093934', text: '#073835', muted: '#415a52', line: '#d9dcd0' }

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function renderEmail(content: EmailContent): Email {
  return { subject: content.subject, html: renderHtml(content), text: renderText(content) }
}

function renderHtml({ lang, subject, before, important, table, after, signature }: EmailContent): string {
  // Everything passes through here, so nothing a guest typed can become HTML.
  const safe = (value: string) => escapeHtml(value).replaceAll('\n', '<br>')
  const paragraph = (value: string, style = '') => `<p style="margin:0 0 16px;${style}">${safe(value)}</p>`
  // Fixed columns and word breaks keep a long email address inside the table on a phone.
  const cell = `padding:8px 0;border-top:1px solid ${color.line};vertical-align:top;overflow-wrap:break-word;word-break:break-word;`

  return `<!doctype html>
<html lang="${escapeHtml(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px 12px;background:${color.page};color:${color.text};font:16px/1.5 Arial,Helvetica,sans-serif;">
<div style="max-width:560px;margin:0 auto;padding:24px;background:${color.card};border:1px solid ${color.line};border-radius:9px;">
<p style="margin:0 0 24px;color:${color.title};font-size:20px;font-weight:bold;">NORBIL</p>
${before.map((text) => paragraph(text)).join('\n')}
${important ? paragraph(important, 'font-weight:bold;') : ''}
${
  table
    ? `<h1 style="margin:24px 0 8px;color:${color.title};font-size:18px;">${safe(table.title)}</h1>
<table style="width:100%;table-layout:fixed;margin:0 0 16px;border-collapse:collapse;">
${table.rows
  .map(
    ([label, value]) =>
      `<tr><th scope="row" style="${cell}width:40%;padding-right:16px;color:${color.muted};font-weight:normal;text-align:left;">${safe(label)}</th><td style="${cell}font-weight:bold;">${safe(value)}</td></tr>`,
  )
  .join('\n')}
</table>`
    : ''
}
${after.map((text) => paragraph(text)).join('\n')}
${signature ? paragraph(signature) : ''}
<p style="margin:24px 0 0;color:${color.muted};font-size:13px;">${safe(footer.join('\n'))}</p>
</div>
</body>
</html>`
}

const footer = [
  company.signature,
  `${company.legalName} · ${company.url.replace('https://', '')} · ${contact.email}`,
]

function renderText({ before, important, table, after, signature }: EmailContent): string {
  return [
    ...before,
    important,
    table && `${table.title}\n${table.rows.map(([label, value]) => `${label}: ${value}`).join('\n')}`,
    ...after,
    signature,
    `--\n${footer.join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}
