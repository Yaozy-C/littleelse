import { fromPrice, sortProducts, products } from "./catalog";

export type SeoFaq = { question: string; answer: string };

const base = (site: string) => site.replace(/\/+$/, "");
const abs = (site: string, path: string) => `${base(site)}${path}`;

export const brandFaqs: SeoFaq[] = [
  {
    question: "What is Little Else?",
    answer:
      "Little Else is an accessories label built around the idea that the little else is the point: the part of the day you choose for yourself, rather than the part that is already decided.",
  },
  {
    question: "What does “the little else is the point” mean?",
    answer:
      "The main thing gets you through the day; the little else makes it yours. It is the brand's way of saying that the object you pick for no practical reason is often the one that makes an ordinary hour feel like your own.",
  },
  {
    question: "Is Little Else a lunch bag brand?",
    answer:
      "Little Else is an accessories label, not a lunch bag company. The insulated lunch bag is our current product, made in 15L and 25L and three colours. It is not the limit of what the label will make.",
  },
  {
    question: "What is the Little Else insulated lunch bag?",
    answer:
      "It is a leak-proof insulated lunch bag with a PEVA lining. It comes in 15L and 25L, in Black, Grey and Navy, with a removable shoulder strap, a front zip pocket and mesh pockets.",
  },
  {
    question: "Where is Little Else made?",
    answer:
      "The first batch is being finalised with a small production partner. Factory, material and certification details will be published before launch; this preview does not invent them.",
  },
  {
    question: "Does Little Else make clothing?",
    answer:
      "Clothing and other objects are in development. They will be released when they meet the same standard as the lunch bag, not on a countdown.",
  },
];

export const lunchBagFaqs: SeoFaq[] = [
  {
    question: "What sizes does the Little Else insulated lunch bag come in?",
    answer:
      "Two sizes: 15 litres (30 × 22 × 23 cm) and 25 litres (35 × 28 × 28 cm). The 15L is for one lunch; the 25L is for a full day or for packing for two. Prices start at $13.37 for the 15L and $13.59 for the 25L.",
  },
  {
    question: "Should I choose the 15L or the 25L lunch bag?",
    answer:
      "Start with the 15L if you pack a lunchbox, a drink and a snack. Choose the 25L if you pack two lunchboxes, a one-litre bottle and fruit, or if you pack for two people. Both use the same leak-proof PEVA lining and removable strap; the 25L adds utensil straps inside the front pocket.",
  },
  {
    question: "Is the Little Else lunch bag insulated?",
    answer:
      "Yes. Oxford fabric outside, a PEVA lining inside, and an insulated body that slows the change in temperature through a commute or a morning at a desk. It is not a hard cooler and we don't publish a fixed hour count: use an ice pack or heat pack for a long day.",
  },
  {
    question: "Is the insulated lunch bag leak-proof?",
    answer:
      "The PEVA lining is leak-proof for everyday spills and condensation. The zip is not a sealed cooler lid, so keep the bag upright and carry loose liquids in a separate bottle.",
  },
  {
    question: "What is PEVA lining, and why use it for a lunch bag?",
    answer:
      "PEVA is a soft, leak-proof plastic lining used in lunch bags and cooler bags. It is water-resistant, odourless and easy to clean, so a spill or a leaky yoghurt does not soak into the fabric. Wipe it with a damp cloth and mild soap, then air dry the bag open.",
  },
  {
    question: "Will a lunchbox and a bottle fit?",
    answer:
      "The 15L fits a lunchbox, a 500 ml bottle in the side mesh pocket and a snack. The 25L fits two lunchboxes, a 1 litre bottle and fruit for the day.",
  },
  {
    question: "Does the lunch bag have a strap and pockets?",
    answer:
      "Yes. Both sizes have a removable, adjustable shoulder strap, a front zip pocket for cutlery and a phone, a side mesh pocket sized for a bottle, and a mesh pocket inside the lid.",
  },
  {
    question: "What colours does the insulated lunch bag come in?",
    answer:
      "Three: Black, Grey and Navy. The lining is pale grey in all three.",
  },
  {
    question: "How do I clean the PEVA lining?",
    answer:
      "Wipe the lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Do not machine wash, bleach or tumble dry.",
  },
  {
    question: "Can I use it as a cooler bag for a picnic?",
    answer:
      "Yes, within reason. The 25L is the better picnic size: it holds two lunchboxes, a large bottle and fruit, and the insulated lining works with an ice pack. It is a soft lunch bag, not a hard cooler.",
  },
];

export function brandSeo(site: string) {
  const url = abs(site, "/little-else");
  return {
    title: "Little Else | Insulated Lunch Bags, 15L & 25L",
    description:
      "Little Else is an accessories label for the hours in between. The insulated lunch bag comes in 15L and 25L, with a leak-proof PEVA lining, in three colours.",
    canonical: url,
    image: abs(site, "/images/og.jpg"),
    type: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${base(site)}/#organization`,
          name: "Little Else",
          alternateName: "little else",
          url: base(site),
          logo: abs(site, "/brand/wordmark-dark.svg"),
          slogan: "The little else is the point.",
          description:
            "An accessories label for the hours in between. The insulated lunch bag comes in 15L and 25L, with a leak-proof PEVA lining and three colours.",
          makesOffer: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Little Else Insulated Lunch Bag",
                category: "Insulated Lunch Bags",
              },
            },
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${base(site)}/#website`,
          url: base(site),
          name: "Little Else",
          alternateName: "Little Else Lunch Bags",
          publisher: { "@id": `${base(site)}/#organization` },
          inLanguage: "en-US",
        },
        {
          "@type": "WebPage",
          "@id": url,
          url,
          name: "About Little Else — insulated lunch bags in 15L and 25L",
          description:
            "Little Else is an accessories label. The insulated lunch bag comes in 15L and 25L, with a leak-proof PEVA lining and three colours.",
          isPartOf: { "@id": `${base(site)}/#website` },
          about: { "@id": `${base(site)}/#organization` },
          inLanguage: "en-US",
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: brandFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        },
      ],
    },
  };
}

export function lunchBagSeo(site: string) {
  const url = abs(site, "/lunch-bag");
  const lunchProducts = products.filter((p) => p.category === "lunch-bags");
  const sorted = sortProducts(lunchProducts);
  const low = Math.min(...lunchProducts.map(fromPrice));
  const high = Math.max(
    ...sorted.flatMap((product) => product.variants.map((variant) => variant.price)),
  );
  return {
    title: "Leak-Proof Insulated Lunch Bag, 15L & 25L | Little Else",
    description: `Leak-proof insulated lunch bags in 15L and 25L: PEVA lining, removable shoulder strap, front and mesh pockets. Three colours. From $${(low / 100).toFixed(0)}.`,
    canonical: url,
    image: abs(site, "/images/og-lunch-bag.jpg"),
    type: "product",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "@id": `${url}#product`,
          name: "Little Else Leak-Proof Insulated Lunch Bag",
          description:
            "A leak-proof insulated lunch bag in 15L and 25L, with an Oxford fabric exterior, a PEVA lining, removable shoulder strap, front zip pocket and mesh pockets. Three colours.",
          image: [
            abs(site, "/images/real/front-black.webp"),
            abs(site, "/images/real/open-grey.webp"),
            abs(site, "/images/real/inuse-grey.webp"),
          ],
          brand: { "@type": "Brand", name: "Little Else" },
          category: "Insulated Lunch Bags",
          material: "Oxford fabric with a PEVA lining",
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            lowPrice: (low / 100).toFixed(2),
            highPrice: (high / 100).toFixed(2),
            offerCount: 6,
            availability: "https://schema.org/InStock",
            url: abs(site, "/shop"),
          },
          hasVariant: sorted.map((product) => ({
            "@type": "Product",
            name: `Little Else Insulated Lunch Bag — ${product.size}`,
            sku: `LE-LB-${product.sizeCode}`,
            size: product.size,
            color: "Black, Grey, Navy",
            material: "Oxford fabric with a PEVA lining",
            additionalProperty: {
              "@type": "PropertyValue",
              name: "Capacity",
              value: `${product.capacityL} L`,
            },
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: (fromPrice(product) / 100).toFixed(2),
              highPrice: (
                Math.max(...product.variants.map((variant) => variant.price)) / 100
              ).toFixed(2),
              offerCount: product.variants.length,
              availability: "https://schema.org/InStock",
              url: abs(site, `/shop/${product.id}`),
            },
          })),
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: lunchBagFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs(site, "/") },
            { "@type": "ListItem", position: 2, name: "Shop", item: abs(site, "/shop") },
            { "@type": "ListItem", position: 3, name: "Lunch bag", item: url },
          ],
        },
      ],
    },
  };
}

export const seoPages = ["/little-else", "/lunch-bag"];
