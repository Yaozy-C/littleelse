import type { SizeKey } from "../shared/catalog";

export const brand = {
  name: "Little Else",
  tagline: "The little else is the point.",
  descriptor: "Accessories for the hours in between.",
  shippingNote: "Complimentary shipping over $75",
  returnsNote: "30-day returns",
  dispatchNote: "Ships in 2–4 working days",
};

export type Feature = {
  number: string;
  title: string;
  body: string;
};

export const features: Feature[] = [
  {
    number: "01",
    title: "PEVA lining",
    body: "A leak-proof PEVA lining keeps the inside away from the fabric and wipes clean after a spill. Hand wash, air dry open.",
  },
  {
    number: "02",
    title: "Insulated for warm meals",
    body: "Oxford fabric outside, PEVA inside. The insulated body holds the temperature of a packed lunch on the way to work.",
  },
  {
    number: "03",
    title: "Wide zip opening",
    body: "Opens flat, so you can see the whole lunch at once and pack it without a jigsaw.",
  },
  {
    number: "04",
    title: "Front zip pocket",
    body: "Cutlery, a phone, a card, the thing you always pat your pocket for.",
  },
  {
    number: "05",
    title: "Removable shoulder strap",
    body: "Carry it by the handles or clip on the adjustable strap and put it over a shoulder.",
  },
  {
    number: "06",
    title: "Mesh pockets",
    body: "A side mesh pocket sized for a bottle, and a mesh pocket inside the lid for smaller things.",
  },
];

export type Scenario = {
  title: string;
  copy: string;
  size: string;
  sizeKey: SizeKey;
};

export const scenarios: Scenario[] = [
  {
    title: "The desk lunch",
    copy: "Packed at eight, eaten at one. The 15L sits under a desk without announcing itself.",
    size: "15L",
    sizeKey: "15l",
  },
  {
    title: "The school run",
    copy: "One 15L for each child, one for you. A strap that goes over a pushchair handle and stays there.",
    size: "15L",
    sizeKey: "15l",
  },
  {
    title: "The long day",
    copy: "A double shift or a late train. The 25L holds breakfast, lunch and the four o'clock snack.",
    size: "25L",
    sizeKey: "25l",
  },
];

export type PackItem = {
  icon:
    | "sandwich"
    | "can"
    | "napkin"
    | "snack"
    | "container"
    | "apple"
    | "bottle"
    | "fruit"
    | "shoes"
    | "pocket";
  label: string;
};

export const packing: Record<SizeKey, PackItem[]> = {
  "15l": [
    { icon: "container", label: "A lunchbox and a drink" },
    { icon: "bottle", label: "A 500 ml bottle in the side pocket" },
    { icon: "fruit", label: "An apple and a pear" },
    { icon: "snack", label: "The four o'clock snack" },
    { icon: "pocket", label: "Cutlery in the front pocket" },
  ],
  "25l": [
    { icon: "container", label: "Two lunchboxes" },
    { icon: "bottle", label: "A 1 litre bottle in the side pocket" },
    { icon: "fruit", label: "Fruit and snacks for the day" },
    { icon: "snack", label: "Breakfast, if you are organised" },
    { icon: "pocket", label: "Utensil straps in the front pocket" },
  ],
  "one-size": [],
};

export type Faq = { question: string; answer: string; topic: string };

export const faqs: Faq[] = [
  {
    topic: "Sizing",
    question: "Which size should I get, 15L or 25L?",
    answer:
      "Start with the 15L if you pack one lunch: a lunchbox, a drink and a snack. Choose the 25L if you pack for two people, for a double shift or for a whole day out. Both use the same PEVA lining, removable strap and pockets; the 25L adds utensil straps inside the front pocket.",
  },
  {
    topic: "Sizing",
    question: "Will the 15L fit inside my tote?",
    answer:
      "Usually, yes. The 15L measures 30 × 22 × 23 cm, so it drops into most everyday totes, backpacks and under a desk. The 25L is 35 × 28 × 28 cm and starts to take up real space.",
  },
  {
    topic: "Food & care",
    question: "How long will it keep my lunch warm?",
    answer:
      "The insulated body and PEVA lining slow the change in temperature through a normal commute or a morning at a desk. It is not a hard cooler and we don't publish a fixed hour count. For a long day, add an ice pack or a heat pack and keep the bag out of direct sun.",
  },
  {
    topic: "Food & care",
    question: "How do I clean the PEVA lining?",
    answer:
      "Wipe the lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Do not machine wash, bleach or tumble dry. The care label on the production bag takes priority.",
  },
  {
    topic: "Food & care",
    question: "Is the bag leak-proof?",
    answer:
      "The PEVA lining is leak-proof for everyday spills and condensation. The zip is not a sealed cooler lid, so keep the bag upright and carry loose liquids in a separate bottle.",
  },
  {
    topic: "Food & care",
    question: "Is it only for lunch?",
    answer:
      "No. It is a bag with an insulated, wipe-clean inside: snacks, baby things, toiletries, cables, a change of clothes. Lunch is simply what it was designed around.",
  },
  {
    topic: "Orders",
    question: "When will my order ship?",
    answer:
      "Orders leave the studio within 2–4 working days. Shipping, taxes and duties are shown in TikTok Shop at checkout.",
  },
  {
    topic: "Orders",
    question: "What is the returns policy?",
    answer:
      "Returns are accepted within 30 days of delivery, unused and in the original packaging. Write to hello@littleelse.com and we will send a return label.",
  },
  {
    topic: "Orders",
    question: "Can I change or cancel an order?",
    answer:
      "Write to hello@littleelse.com within 12 hours of ordering with your order number. If the order has not left the studio, we will change or cancel it.",
  },
  {
    topic: "The brand",
    question: "Where is it made?",
    answer:
      "The first batch is made with a small production partner. Materials and certifications are listed on each product page.",
  },
  {
    topic: "The brand",
    question: "When is the clothing coming?",
    answer:
      "When it meets the same standard. The lunch bag is the first object; yoga socks and one-pieces are next.",
  },
];

export const materials = [
  { label: "Outer", value: "Oxford fabric." },
  {
    label: "Lining",
    value: "Leak-proof PEVA lining, wipe clean.",
  },
  { label: "Zip", value: "Wide zip with a rounded pull." },
  {
    label: "Strap",
    value: "Removable, adjustable nylon shoulder strap.",
  },
  {
    label: "Pockets",
    value: "Front zip pocket, side mesh pocket, lid mesh pocket.",
  },
  { label: "Care", value: "Hand wash. Air dry open. Do not machine wash." },
];

export const helpSections = [
  {
    id: "care",
    title: "How to clean a PEVA lunch bag.",
    body: [
      "Wipe the PEVA lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open, away from direct heat.",
      "Do not machine wash, bleach or tumble dry. The care label on the bag takes priority over this page.",
    ],
  },
  {
    id: "smell",
    title: "How to stop a lunch bag smelling.",
    body: [
      "Empty the bag after lunch instead of leaving a container inside overnight, wipe the lining after a spill, and store the bag open and dry.",
      "For a lingering smell, wipe with mild soap and water, air it open in the shade, and make sure it is completely dry before the next use.",
    ],
  },
  {
    id: "machine-wash",
    title: "Can it go in the washing machine?",
    body: [
      "No. Machine washing can distort the insulated body and the structured base.",
      "Wipe the PEVA lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Do not bleach or tumble dry.",
    ],
  },
  {
    id: "food-safety",
    title: "Ice packs and food safety.",
    body: [
      "The insulated body and PEVA lining slow the change in temperature through a normal commute, but this is not a hard cooler.",
      "Use an ice pack or heat pack for long days, start with food that is already cold or hot, keep the bag out of direct sun, and follow normal food-safety guidance for anything perishable.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    body: [
      "Orders leave the studio within 2–4 working days.",
      "Shipping options, rates, taxes and any free-shipping threshold are shown in TikTok Shop at checkout.",
    ],
  },
  {
    id: "returns",
    title: "Returns",
    body: [
      "Returns are accepted within 30 days of delivery, unused and in the original packaging.",
      "Write to hello@littleelse.com and we will send a return label.",
    ],
  },
  {
    id: "orders",
    title: "Orders & payment",
    body: [
      "This site is the lookbook; the Buy button opens the matching listing on TikTok Shop, where payment, delivery and returns are handled.",
      "Pick the same size and colour in TikTok Shop — the selection here is not carried over. For a change or cancellation, write to hello@littleelse.com within 12 hours of ordering.",
    ],
  },
];


export const brandManifesto = {
  line: "The main thing gets you through the day. The little else makes it yours.",
  body: [
    "An accessory is not an extra. It is the part you choose when everything else is decided. A shape, a colour, a small act of preference.",
    "Little Else makes objects for the hours in between — the commute, the lunch, the walk home. Quiet things, with a little defiance. Not because you need more, because this one feels like you.",
  ],
};

export const brandObjectPoints = [
  {
    title: "A bag, not a box",
    body: "The insulated lunch bag is a shape that looks like something you chose, not something you were handed at a conference.",
  },
  {
    title: "For the in-between",
    body: "The commute, the lunch, the walk home. Made to be carried without thinking, and noticed only when someone asks where it is from.",
  },
  {
    title: "Quiet, with a little defiance",
    body: "No logos shouting. Black, Grey and Navy, a soft shape, a small refusal of the obvious.",
  },
];

export const leftOutTags = ["No logos", "No seasons", "No clichés", "No excess"];
