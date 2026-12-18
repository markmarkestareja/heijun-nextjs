import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Website Terms of Use, shared by the /terms page and its Markdown version.
 *
 * DRAFT written for the agent-readiness checks: have Heijun read and approve
 * it (or swap in their own terms) before launch. Update LAST_UPDATED on every
 * change.
 */
export const TERMS_LAST_UPDATED = "December 18, 2026";

export const TERMS_INTRO = `These Terms of Use apply to your use of the ${SITE_NAME} ("Heijun", "we", "us") website at ${SITE_URL}. By using the website you agree to them. If you do not agree, please do not use the website.`;

export const TERMS_SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "About this website",
    paragraphs: [
      "This website describes the hotel supplies Heijun sells wholesale and lets businesses contact us. It is not an online store: no orders are placed or paid for on the website.",
    ],
  },
  {
    heading: "Product information",
    paragraphs: [
      "We try to keep product descriptions, sizes and photos accurate, but colors, materials, packaging and availability can change and photos may differ slightly from the products supplied. Please confirm the details that matter to you with our team before ordering.",
    ],
  },
  {
    heading: "Prices, quotations and orders",
    paragraphs: [
      "Prices are not published on the website. Prices, minimum quantities, customization, lead times, delivery and payment terms are set out in the quotation we send you, and an order is only confirmed when both sides agree to it in writing. Sending an inquiry through the website does not create an order or oblige either side to buy or sell.",
    ],
  },
  {
    heading: "Inquiries and your information",
    paragraphs: [
      "When you send an inquiry, we use the details you give us (such as your name, company, email, phone number and address) to answer you, prepare quotations and follow up on your request. We handle personal information in line with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173). To ask about or correct the information we hold about you, contact us using the details below.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The Heijun name, logo, text, photos and other content on this website belong to Heijun or are used with permission. You may view and share pages for your own business purposes, such as planning a purchase, but you may not copy, sell or republish the content without our written permission. Other brand names and logos shown belong to their owners.",
    ],
  },
  {
    heading: "Use of the website",
    paragraphs: [
      "Please do not misuse the website, for example by sending false or abusive inquiries, trying to break into it, or interfering with how it works. Automated tools may read the website in line with our robots.txt file.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "The website links to other sites, such as social media pages and maps. We are not responsible for their content or how they handle your information.",
    ],
  },
  {
    heading: "Liability",
    paragraphs: [
      "The website is provided as it is. To the extent the law allows, Heijun is not liable for losses that come from using the website or relying on its content. Nothing in these terms limits rights you have under Philippine law that cannot be limited.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The date at the top shows when they last changed. Using the website after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: ["These terms are governed by the laws of the Republic of the Philippines."],
  },
];

export function termsMarkdown(contactMarkdown: string) {
  return `# Terms of Use

Last updated: ${TERMS_LAST_UPDATED}

${TERMS_INTRO}

${TERMS_SECTIONS.map(
  (s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`,
).join("\n\n")}

## Contact us

${contactMarkdown}
`;
}
