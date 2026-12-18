// The email the contact form sends to Heijun staff for each website inquiry.
// Email apps ignore web fonts, <link> stylesheets and most layout CSS, so this is built
// from tables and inline styles. Georgia stands in for Minion Pro.

export type InquiryEmailInput = {
  name: string;
  email: string;
  address: string;
  company: string;
  number: string;
  category: string;
  /** The product's display name, or "" when the customer didn't pick one. */
  product: string;
  branch: string;
  message: string;
  sentAt?: Date;
};

export type InquiryEmail = { subject: string; html: string; text: string };

const INK = "#35280b";
const MUTED = "#5f5646";
const GOLD_TEXT = "#8a6414";
const GOLD_BORDER = "#dbc774";
const GOLD_DARK = "#704d00";
const RED = "#d00000";
const RED_TEXT = "#c00000";
const CREAM = "#fffcf4";
const RULE = "#eee7d8";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strips line breaks so user input can't add extra email headers. */
function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function firstName(name: string) {
  return oneLine(name).split(/\s+/)[0] || "customer";
}

/** A tel: link target: digits and a leading + only. */
function telHref(number: string) {
  const trimmed = number.trim();
  const digits = trimmed.replace(/\D/g, "");
  return trimmed.startsWith("+") ? `+${digits}` : digits;
}

function formatSentAt(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function sectionLabel(text: string, color = GOLD_TEXT) {
  return `<div style="font-family:${SANS};font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:${color};margin:0 0 6px;">${escapeHtml(text)}</div>`;
}

/** A label/value table. Values are already-escaped HTML. */
function detailsTable(rows: [label: string, valueHtml: string][]) {
  const body = rows
    .map(([label, value], i) => {
      const border = i < rows.length - 1 ? `border-bottom:1px solid ${RULE};` : "";
      return `<tr>
<th scope="row" align="left" valign="top" width="140" style="${border}padding:12px 12px 12px 0;font-family:${SANS};font-size:15px;font-weight:normal;color:${MUTED};">${escapeHtml(label)}</th>
<td valign="top" style="${border}padding:12px 0;font-family:${SANS};font-size:15px;color:${INK};word-break:break-word;">${value}</td>
</tr>`;
    })
    .join("\n");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${body}</table>`;
}

function link(href: string, text: string) {
  return `<a href="${escapeHtml(href)}" style="color:${GOLD_TEXT};text-decoration:underline;">${escapeHtml(text)}</a>`;
}

export function buildInquiryEmail(input: InquiryEmailInput): InquiryEmail {
  const name = oneLine(input.name);
  const email = oneLine(input.email);
  const number = oneLine(input.number);
  const company = oneLine(input.company);
  const product = oneLine(input.product);
  const category = oneLine(input.category);
  const branch = oneLine(input.branch);
  const address = oneLine(input.address);
  const message = input.message.trim();
  const sentAt = formatSentAt(input.sentAt ?? new Date());
  const topic = product || category;

  const subject = oneLine(`New inquiry: ${topic} from ${name}`);

  const intro = `${escapeHtml(name)}${company ? ` of ${escapeHtml(company)}` : ""} asked about ${
    product ? "this product" : "this category"
  }. Nearest branch: <strong style="color:${INK};">${escapeHtml(branch)}</strong>.`;

  const mailto = `mailto:${email}?subject=${encodeURIComponent(`Re: ${topic}`)}`;
  const tel = `tel:${telHref(number)}`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
<style>
@media (max-width: 480px) {
  .px { padding-left: 20px !important; padding-right: 20px !important; }
  .btn { display: block !important; width: 100% !important; box-sizing: border-box; text-align: center; margin: 0 0 10px 0 !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background:#f3f1ec;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(message.slice(0, 120) || `${name} sent an inquiry from the website.`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f1ec;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e6dfcf;border-radius:6px;border-collapse:separate;overflow:hidden;">

<tr><td class="px" style="background-color:${GOLD_BORDER};background-image:linear-gradient(to top left,#af821d,#dbc774,#eff0b9);padding:22px 32px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="font-family:${SERIF};font-size:20px;letter-spacing:3px;color:${INK};">HEIJUN</td>
<td align="right" style="font-family:${SANS};font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:${INK};">Website inquiry</td>
</tr></table>
</td></tr>
<tr><td style="height:4px;line-height:4px;font-size:0;background:${RED};">&nbsp;</td></tr>

<tr><td class="px" style="padding:32px 32px 8px;">
${sectionLabel(category, RED_TEXT)}
<h1 style="margin:0 0 10px;font-family:${SERIF};font-size:30px;font-weight:normal;line-height:1.2;color:${INK};">${escapeHtml(topic)}</h1>
<p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.5;color:${MUTED};">${intro}</p>
</td></tr>

<tr><td class="px" style="padding:24px 32px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CREAM};border:1px solid ${GOLD_BORDER};border-radius:6px;border-collapse:separate;">
<tr><td style="padding:20px 24px;">
${sectionLabel("Message")}
<p style="margin:0;font-family:${SERIF};font-size:18px;line-height:1.55;color:${INK};white-space:pre-line;">${
    message ? escapeHtml(message) : `<span style="color:${MUTED};">No message was written.</span>`
  }</p>
</td></tr>
</table>
</td></tr>

<tr><td class="px" style="padding:0 32px 8px;">
<a class="btn" href="${escapeHtml(mailto)}" style="display:inline-block;background:${RED};color:#ffffff;text-decoration:none;font-family:${SANS};font-size:15px;font-weight:bold;padding:14px 24px;border-radius:4px;margin:0 10px 10px 0;">Reply to ${escapeHtml(firstName(name))}</a>
<a class="btn" href="${escapeHtml(tel)}" style="display:inline-block;border:1px solid #af821d;color:${GOLD_DARK};text-decoration:none;font-family:${SANS};font-size:15px;font-weight:bold;padding:13px 24px;border-radius:4px;margin:0 0 10px 0;">Call ${escapeHtml(number)}</a>
</td></tr>

<tr><td class="px" style="padding:20px 32px 8px;">
${sectionLabel("Customer details")}
${detailsTable([
  ["Name", escapeHtml(name)],
  ["Email", link(`mailto:${email}`, email)],
  ["Contact number", link(tel, number)],
  ["Company", company ? escapeHtml(company) : "-"],
  ["Address", escapeHtml(address)],
])}
</td></tr>

<tr><td class="px" style="padding:20px 32px 8px;">
${sectionLabel("Inquiry")}
${detailsTable([
  ["Category", escapeHtml(category)],
  ["Product", product ? escapeHtml(product) : "-"],
  ["Nearest branch", escapeHtml(branch)],
])}
</td></tr>

<tr><td class="px" style="background:#f7f7f7;padding:20px 32px;font-family:${SANS};font-size:13px;line-height:1.5;color:${MUTED};">
Sent from the website contact form on ${escapeHtml(sentAt)}. Replying to this email goes straight to the customer.
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    `New website inquiry: ${topic}`,
    "",
    "Message:",
    message || "-",
    "",
    "Customer details",
    `Name: ${name}`,
    `Email: ${email}`,
    `Contact number: ${number}`,
    `Company: ${company || "-"}`,
    `Address: ${address}`,
    "",
    "Inquiry",
    `Category: ${category}`,
    `Product: ${product || "-"}`,
    `Nearest branch: ${branch}`,
    "",
    `Sent from the website contact form on ${sentAt}. Replying to this email goes straight to the customer.`,
  ].join("\n");

  return { subject, html, text };
}
