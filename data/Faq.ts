import { CONFIRM } from "@/lib/business";

/**
 * Buyer FAQ for /faq. Keep each answer to about 40–60 words, in plain language.
 * Replace each CONFIRM with the client's answer before launch; never guess.
 */
export const FAQS: { question: string; answer: string }[] = [
  {
    question: "What does Heijun Hotel Supplies sell?",
    answer:
      "Heijun sells hotel supplies wholesale: hotel amenities and toiletries, bed linens and towels, pillows, guest room supplies, housekeeping trolleys and tools, lobby products, restaurant supplies and leather accessories. We supply hotels, resorts, inns and restaurants in the Philippines from our branches in Angeles City, Pampanga and Boracay, Aklan.",
  },
  {
    question: "Where are your branches?",
    answer:
      "We have two branches. The Angeles City branch is at Blk. 7 Lot 1 Malabanias Rd., Josefa Subd., Malabanias, Angeles City, and serves Pampanga, Clark and Central Luzon. The Boracay branch is at Lovell's Compound, Main Road, Balabag, Boracay, and serves resorts on the island and across Aklan.",
  },
  {
    question: "Which areas do you deliver to?",
    answer: `We serve hotels in Angeles City, Clark, Pampanga and Central Luzon from our Angeles branch, and resorts on Boracay and in Aklan from our Boracay branch. Delivery coverage outside these areas, and any delivery fees: ${CONFIRM}. Tell us your location when you ask for a quote and we will confirm.`,
  },
  {
    question: "Is there a minimum order quantity?",
    answer: `Minimum order quantities: ${CONFIRM}. Minimums can differ by product, especially for customized amenities and linens. Send us the items and quantities you need through our contact form, and our team will tell you the minimum for each product before you commit to an order.`,
  },
  {
    question: "Can you put our hotel logo or a custom scent on amenities?",
    answer: `Yes, we customize hotel amenities to match your brand, including colors, fragrance and design. Logo printing on amenities, linens or towels: ${CONFIRM}. Customized orders usually need more lead time and may have a higher minimum quantity, so share your design and quantities early when you request a quote.`,
  },
  {
    question: "How long does an order take to arrive?",
    answer: `Lead times: ${CONFIRM}. Items we have in stock can usually be prepared sooner than customized or large orders. If you are opening a new property or have a fixed date, tell us your deadline when you request a quote so we can plan the order around it.`,
  },
  {
    question: "How do I request a quote?",
    answer:
      "Fill out the form on our contact page, or call or email the branch nearest to you. Include your property name and location, the products you need, the quantities, and when you need them. Our team will reply with a quote and answer any questions about specifications or customization.",
  },
  {
    question: "What are your payment terms?",
    answer: `Payment terms and accepted payment methods: ${CONFIRM}. Terms may differ for first orders, repeat accounts and large or customized orders. Ask our sales team when you request a quote and they will explain the options available for your property before you place an order.`,
  },
  {
    question: "Do you supply resorts, inns and restaurants, or only hotels?",
    answer:
      "We supply all kinds of hospitality businesses, not only hotels. Our customers include beach resorts, boutique hotels, inns and restaurants. Smaller properties can order the same amenities, linens and guest room supplies as larger hotels, and restaurants can order glassware, flatware, porcelain, banquet furniture and service carts.",
  },
];
