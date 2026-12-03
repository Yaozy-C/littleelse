export type JournalPost = {
  slug: string;
  number: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  lede: string;
  body: string[];
  quote?: string;
};

export const journalPosts: JournalPost[] = [
  {
    slug: "what-we-leave-out",
    number: "01",
    category: "Design",
    title: "What we leave out",
    excerpt: "The shortest list is the hardest one.",
    image: "/images/campaign/woman.jpg",
    imageAlt:
      "A woman walking along a country road with a bouquet of flowers",
    lede:
      "A short collection is not a smaller ambition. It is a longer list of things we have decided not to do.",
    body: [
      "No logos shouting. The person is the statement. No new colour every month just to fill a calendar. A colour arrives when it earns its place.",
      "No cooler branding, no expedition language, no lifestyle props. It is an object for lunch, not a piece of equipment.",
      "No forty-SKU catalogue. No features you will never use. What is left is the object, the colours, and the hour it belongs to.",
    ],
    quote: "No logos. No seasons. No clichés. No excess.",
  },
  {
    slug: "why-a-lunch-bag",
    number: "02",
    category: "Studio",
    title: "Why a lunch bag",
    excerpt:
      "Why we started with lunch, and why the bag is only part of the idea.",
    image: "/images/campaign/table.jpg",
    imageAlt: "Coffee, oranges and a book on a quiet table",
    lede:
      "We started with lunch. A lunch bag is a way into the idea, not a statement about everything Little Else will make.",
    body: [
      "We started with lunch because it is one of the few hours of the day that is not already spoken for. Not the main event. Not a holiday. Just an hour that belongs to you.",
      "A lunch bag is an ordinary object. It is also the kind of object you choose for no practical reason — the one that makes the hour feel a little more like yours. That is the part we care about.",
      "So we made one shape, in two sizes and three colours, and stopped. That is enough for now.",
    ],
    quote: "A lunch bag is a way in.",
  },
  {
    slug: "one-piece-one-decision",
    number: "03",
    category: "One-pieces",
    title: "One piece, one decision",
    excerpt: "A single piece for the long day, and the hour after.",
    image: "/images/campaign/one-piece.jpg",
    imageAlt:
      "A woman in a white one-piece outside a modern building at night",
    lede: "A one-piece removes a decision. That is the whole point.",
    body: [
      "Most mornings start with a negotiation: what to wear, what to carry, what the day asks for. A one-piece ends the negotiation before it begins.",
      "We are working on one piece with a relaxed leg and a defined waist — an object for the hours that keep going. Not a uniform. A decision already made.",
      "It is in development. This is the idea, not the final sample.",
    ],
    quote: "One piece. One decision.",
  },
];

export const getJournalPost = (slug: string) =>
  journalPosts.find((post) => post.slug === slug);
