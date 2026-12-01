import {
  CHECKOUT_URL,
  PRICE,
  PRICE_CURRENCY,
  SITE_NAME,
  SITE_URL,
} from "~/app/_constants/site";
import { FAQ, META, PRICING } from "~/app/landing/_constants/landing-copy";

/**
 * Builds the page's schema.org graph: the website, the product as a
 * SoftwareApplication (with an Offer only when a real price is configured),
 * and the FAQ, all from the same copy the page renders.
 *
 * @returns A JSON-LD object ready to serialize.
 */
export function getStructuredData() {
  const price = PRICE.replace(/[^0-9.]/g, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: META.description,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#product`,
        name: SITE_NAME,
        description: META.description,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og.png`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Linux, Windows",
        featureList: PRICING.features,
        ...(price && {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: PRICE_CURRENCY,
            url: CHECKOUT_URL.startsWith("http")
              ? CHECKOUT_URL
              : `${SITE_URL}/#pricing`,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: PRICE_CURRENCY,
              billingDuration: "P1M",
              unitCode: "MON",
            },
          },
        }),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

/**
 * Serializes JSON-LD for an inline script, escaping `<` so no string can close the tag.
 *
 * @param data - The JSON-LD object.
 * @returns Script-safe JSON.
 */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
