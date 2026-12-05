import { fromPrice, sortProducts, products, type Product } from "./catalog";
import { TIKTOK_PROFILE_URL, TIKTOK_SHOP_STORE_URL } from "./tiktok-shop";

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
    question: "How long does an insulated lunch bag keep food cold?",
    answer:
      "It depends on the starting temperature of the food, how full the bag is, the room you leave it in and whether you add an ice pack, so we don't publish a fixed hour count. The insulated body and PEVA lining slow the change in temperature through a commute or a morning at a desk. For a long day, chill the bag first, add an ice pack and keep it out of direct sun.",
  },
  {
    question: "Can it keep a hot lunch warm?",
    answer:
      "Yes, for the trip and the hours around lunch rather than all day. Pack the food hot, add a heat pack, and follow normal food-safety guidance: hot food should stay hot, and it shouldn't sit out for hours. The bag is insulated, not heated.",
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
    question: "How many litres should a lunch bag be?",
    answer:
      "There is no single rule, but the two Little Else sizes cover the usual cases. The 15L is for one person's lunch: a lunchbox, a 500 ml bottle in the side pocket and a snack. The 25L is for a full day or two people: two lunchboxes, a 1 litre bottle and fruit.",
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
    question: "Is the insulated lunch bag durable?",
    answer:
      "It is built as a fabric bag, not a hard cooler: an Oxford fabric shell, a structured base, a wide zip and a leak-proof PEVA lining that keeps spills off the fabric. We don't publish an abrasion rating or a lifetime warranty. Wiping spills, not overfilling it, carrying it by the handles when it is heavy and storing it open and dry are what make any fabric lunch bag last.",
  },
  {
    question: "How do I clean the PEVA lining?",
    answer:
      "Wipe the lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Do not machine wash, bleach or tumble dry.",
  },
  {
    question: "Can I put the lunch bag in the washing machine?",
    answer:
      "No. Machine washing can distort the insulated body and the structured base. Wipe the PEVA lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Do not bleach or tumble dry.",
  },
  {
    question: "How do I stop my lunch bag smelling?",
    answer:
      "Empty it after lunch instead of leaving a container inside overnight, wipe the lining after spills, and store it open and dry. For a lingering smell, wipe with mild soap and water, air it open in the shade, and make sure it is completely dry before the next use.",
  },
  {
    question: "Can I use it as a cooler bag for a picnic?",
    answer:
      "Yes, within reason. The 25L is the better picnic size: it holds two lunchboxes, a large bottle and fruit, and the insulated lining works with an ice pack. It is a soft lunch bag, not a hard cooler.",
  },
];

export const workLunchBagFaqs: SeoFaq[] = [
  {
    question: "What size lunch bag do I need for a 12-hour shift?",
    answer:
      "The 25L. It holds two lunchboxes, a one-litre bottle in the side mesh pocket and fruit, and the utensil straps keep a fork in the front pocket. The 15L is for one meal and a drink; it is the better bag for a commute and a desk day.",
  },
  {
    question: "Will the 15L fit a lunchbox and a one-litre bottle?",
    answer:
      "The lunchbox, yes; the one-litre bottle, no. The 15L side pocket is sized for a 500 ml bottle. If a litre of water is part of the day, take the 25L.",
  },
  {
    question: "Is it leak-proof enough to carry to work?",
    answer:
      "The PEVA lining is leak-proof for everyday spills and condensation. The zip is not a sealed cooler lid, so keep the bag upright and carry loose liquids in their own bottle.",
  },
  {
    question: "Can I put it in the office fridge?",
    answer:
      "Yes. Wipe the outside dry before it goes back into your bag, and empty it at the end of the day rather than leaving a container inside.",
  },
  {
    question: "How do I clean it at work?",
    answer:
      "A damp cloth and mild soap are enough for most days. Wipe the lining, get into the corners and along the zip, then leave the bag open to air dry. Do not machine wash, bleach or tumble dry.",
  },
  {
    question: "Does it keep food cold all day?",
    answer:
      "It slows the change in temperature; it does not stop it. We don't publish a fixed hour count because the answer depends on the food's starting temperature, how full the bag is, the room and whether there is an ice pack. For a twelve-hour shift, pack cold food cold and treat the ice pack as part of the lunch.",
  },
  {
    question: "Will it fit in a work tote or a backpack?",
    answer:
      "The 15L is 30 × 22 × 23 cm and the 25L is 35 × 28 × 28 cm, measured outside with the handles down. Check those numbers against the bag you carry; the 15L is the one that disappears into a tote, the 25L is happier on its own strap.",
  },
  {
    question: "Is it machine washable?",
    answer:
      "No. Wipe the PEVA lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open. Machine washing can distort the insulated body and the structured base.",
  },
];

export const tiktokShopFaqs: SeoFaq[] = [
  {
    question: "Is Little Else on TikTok Shop?",
    answer:
      "Yes. Little Else has an official TikTok Shop store in the US, and the insulated lunch bag is listed there in 15L and 25L, in Black, Grey and Navy.",
  },
  {
    question: "How do I find the Little Else lunch bag on TikTok Shop?",
    answer:
      "Search “Little Else” in TikTok Shop, or use the store link on this page. The lunch bag listing is the insulated lunch bag with an adjustable strap and pockets. Choose 15L or 25L and your colour inside the listing.",
  },
  {
    question: "Can I buy the lunch bag on this website?",
    answer:
      "No. This site is the lookbook: it shows the sizes, materials and care. Checkout, payment, delivery and returns happen on TikTok Shop. The Buy links open the matching listing.",
  },
  {
    question: "Does Little Else ship to the US?",
    answer:
      "The TikTok Shop store linked from this page is the US store. Delivery options and the estimated date for your address are shown at TikTok Shop checkout.",
  },
  {
    question: "How much is the lunch bag on TikTok Shop?",
    answer:
      "Prices on this site start at $13.37 for the 15L and $13.59 for the 25L. TikTok Shop shows the current price, any coupon and the shipping cost for your address at checkout; the checkout price is the one that applies.",
  },
  {
    question: "Can I return the lunch bag?",
    answer:
      "Returns are handled by TikTok Shop under its return policy. The listing shows the terms that apply before you buy. If anything is unclear, write to hello@littleelse.com.",
  },
  {
    question: "Which size should I choose?",
    answer:
      "The 15L is for one person's lunch: a lunchbox, a 500 ml bottle and a snack. The 25L is for a full day or two people: two lunchboxes, a 1 litre bottle and fruit. The size guide compares both side by side.",
  },
  {
    question: "Why does the buy link open TikTok?",
    answer:
      "Because the order is completed on TikTok Shop. This site does not take payment, keep a cart or ship orders; TikTok Shop handles the transaction from checkout to delivery.",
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
          sameAs: [TIKTOK_SHOP_STORE_URL, TIKTOK_PROFILE_URL],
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
    title: "Insulated Lunch Bag 15L & 25L | Leak-Proof, Wipe-Clean",
    description: `Insulated lunch bags in 15L and 25L: leak-proof PEVA lining, wipe-clean inside, structured base, removable strap. Cold or warm on the commute. From $${(low / 100).toFixed(0)}.`,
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
            "A leak-proof insulated lunch bag in 15L and 25L, with an Oxford fabric exterior, a PEVA lining and an insulated body that slows the temperature change. Wipe-clean inside, structured base, removable shoulder strap, front zip pocket and mesh pockets. Three colours.",
          image: [
            abs(site, "/images/real/front-black.webp"),
            abs(site, "/images/real/open-grey.webp"),
            abs(site, "/images/real/inuse-grey.webp"),
          ],
          brand: { "@type": "Brand", name: "Little Else" },
          category: "Insulated Lunch Bags",
          material: "Oxford fabric with a PEVA lining",
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Capacity",
              value: "15 L or 25 L",
            },
            {
              "@type": "PropertyValue",
              name: "Insulation",
              value:
                "Soft-sided insulated body with a leak-proof PEVA lining; add an ice pack or heat pack for a long day",
            },
            {
              "@type": "PropertyValue",
              name: "Cleaning",
              value:
                "Wipe clean with a damp cloth and mild soap; hand wash; air dry open; do not machine wash or tumble dry",
            },
            {
              "@type": "PropertyValue",
              name: "Durability",
              value: "Oxford fabric shell, structured base and wide zip",
            },
          ],
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            lowPrice: (low / 100).toFixed(2),
            highPrice: (high / 100).toFixed(2),
            offerCount: 6,
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            url: abs(site, "/shop"),
          },
          hasVariant: sorted.map((product) => ({
            "@type": "Product",
            name: `Little Else Insulated Lunch Bag — ${product.size}`,
            sku: `LE-LB-${product.sizeCode}`,
            size: product.size,
            color: "Black, Grey, Navy",
            material: "Oxford fabric with a PEVA lining",
            additionalProperty: [
              {
                "@type": "PropertyValue",
                name: "Capacity",
                value: `${product.capacityL} L`,
              },
              {
                "@type": "PropertyValue",
                name: "Dimensions",
                value: product.dimensions,
              },
            ],
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: (fromPrice(product) / 100).toFixed(2),
              highPrice: (
                Math.max(...product.variants.map((variant) => variant.price)) / 100
              ).toFixed(2),
              offerCount: product.variants.length,
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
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

export function workLunchBagSeo(site: string) {
  const url = abs(site, "/lunch-bag-for-work");
  const description =
    "A work lunch bag in 15L and 25L: leak-proof PEVA lining, wipe-clean inside, removable strap. For the commute, the desk day and the 12-hour shift.";
  return {
    title: "Lunch Bag for Work: 15L & 25L, Leak-Proof | Little Else",
    description,
    canonical: url,
    image: abs(site, "/images/og-lunch-bag.jpg"),
    type: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": url,
          url,
          name: "Lunch bag for work",
          description,
          about: {
            "@type": "Thing",
            name: "Lunch bag for work, commutes and 12-hour shifts",
          },
          inLanguage: "en-US",
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: workLunchBagFaqs.map((item) => ({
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
            { "@type": "ListItem", position: 3, name: "Lunch bag for work", item: url },
          ],
        },
      ],
    },
  };
}

export function tiktokShopSeo(site: string) {
  const url = abs(site, "/tiktok-shop");
  const lunchProducts = sortProducts(
    products.filter((product) => product.category === "lunch-bags"),
  );
  const description =
    "Shop Little Else on TikTok Shop in the US. The insulated lunch bag comes in 15L and 25L, Black, Grey and Navy. Payment and delivery stay inside TikTok.";
  return {
    title: "Little Else TikTok Shop | Insulated Lunch Bag 15L & 25L",
    description,
    canonical: url,
    image: abs(site, "/images/og-lunch-bag.jpg"),
    type: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": url,
          url,
          name: "Little Else on TikTok Shop",
          description,
          about: { "@type": "Thing", name: "Little Else insulated lunch bag" },
          sameAs: [TIKTOK_SHOP_STORE_URL, TIKTOK_PROFILE_URL],
          inLanguage: "en-US",
        },
        {
          "@type": "ItemList",
          "@id": `${url}#products`,
          name: "Little Else lunch bags on TikTok Shop",
          itemListElement: lunchProducts.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: `Little Else ${product.size} insulated lunch bag`,
              image: abs(site, product.image),
              url: abs(site, `/shop/${product.id}`),
              category: "Insulated Lunch Bags",
            },
          })),
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: tiktokShopFaqs.map((item) => ({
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
            { "@type": "ListItem", position: 2, name: "TikTok Shop", item: url },
          ],
        },
      ],
    },
  };
}


export function productSeo(site: string, product: Product) {
  const url = abs(site, `/shop/${product.id}`);
  const isLunch = product.category === "lunch-bags";
  const from = fromPrice(product);
  const description = isLunch
    ? product.sizeKey === "15l"
      ? `The 15L Little Else insulated lunch bag: a lunchbox, a 500 ml bottle and a snack, with a leak-proof PEVA lining and removable strap. From $${(from / 100).toFixed(2)}.`
      : `The 25L Little Else insulated lunch bag: two lunchboxes, a 1 litre bottle and a full day, with a leak-proof PEVA lining and removable strap. From $${(from / 100).toFixed(2)}.`
    : product.description;
  const title = isLunch
    ? `${product.size} Insulated Lunch Bag — Leak-Proof PEVA | Little Else`
    : `${product.name} | Little Else`;
  const images = Array.from(
    new Set(
      Object.values(product.images)
        .flatMap((views) => Object.values(views))
        .filter((image): image is string => Boolean(image))
        .concat(product.image),
    ),
  );
  const offers = product.variants.map((variant) => ({
    "@type": "Offer",
    sku: `LE-LB-${product.sizeCode}-${variant.id.toUpperCase()}`,
    name: `${product.size} — ${variant.name}`,
    price: (variant.price / 100).toFixed(2),
    priceCurrency: "USD",
    availability:
      variant.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    url: `${url}?color=${variant.id}`,
    seller: { "@type": "Organization", name: "Little Else" },
  }));
  return {
    title,
    description,
    canonical: url,
    image: abs(site, product.image),
    type: "product",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "@id": `${url}#product`,
          name: isLunch
            ? `Little Else ${product.size} Insulated Lunch Bag`
            : product.name,
          description: product.description,
          image: images.map((image) => abs(site, image)),
          sku: `LE-LB-${product.sizeCode}`,
          brand: { "@type": "Brand", name: "Little Else" },
          category: isLunch ? "Insulated Lunch Bags" : "Accessories",
          material: product.material,
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Capacity",
              value: `${product.capacityL} L`,
            },
            {
              "@type": "PropertyValue",
              name: "Dimensions",
              value: product.dimensions,
            },
            {
              "@type": "PropertyValue",
              name: "Care",
              value:
                "Wipe clean with a damp cloth and mild soap; hand wash; air dry open; do not machine wash or tumble dry",
            },
            {
              "@type": "PropertyValue",
              name: "Colours",
              value: product.variants.map((variant) => variant.name).join(", "),
            },
          ],
          offers,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs(site, "/") },
            { "@type": "ListItem", position: 2, name: "Shop", item: abs(site, "/shop") },
            {
              "@type": "ListItem",
              position: 3,
              name: `${product.size} insulated lunch bag`,
              item: url,
            },
          ],
        },
      ],
    },
  };
}

export const seoPages = ["/little-else", "/lunch-bag", "/lunch-bag-for-work", "/tiktok-shop"];
