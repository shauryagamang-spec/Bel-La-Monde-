import { site } from "@/content/site";
import { groupBrand, properties, type Property } from "@/content/properties";

/**
 * JSON-LD for the Bellamonde group (rendered on every page). Honest minimum:
 * no ratings, no fabricated addresses — just the organisation and its houses.
 */
export function organizationSchema() {
  const base = site.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${groupBrand.name} ${groupBrand.descriptor}`,
    description: groupBrand.tagline,
    url: base,
    sameAs: [site.social.instagram, site.social.facebook],
    subOrganization: properties.map((p) => ({
      "@type": "Hotel",
      name: p.name,
      url: `${base}${p.href}`,
    })),
  };
}

/**
 * JSON-LD for one group property. Only states what we actually know: name, url,
 * parent brand, and the location string when it's real (never "Coming soon").
 */
export function propertySchema(p: Property) {
  const base = site.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: p.name,
    url: `${base}${p.href}`,
    ...(p.type ? { description: p.tagline } : {}),
    ...(p.location && p.location !== "Coming soon"
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: p.location.replace(/\s·\s/g, ", "),
            addressCountry: "IN",
          },
        }
      : {}),
    parentOrganization: {
      "@type": "Organization",
      name: `${groupBrand.name} ${groupBrand.descriptor}`,
      url: base,
    },
  };
}

/** JSON-LD for the property (schema.org Resort ⊂ LodgingBusiness). */
export function lodgingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phones.reception,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    checkinTime: "14:00",
    checkoutTime: "11:00",
    amenityFeature: [
      "Swimming pool",
      "Restaurant",
      "Free Wi-Fi",
      "Banquet hall",
      "Room service",
      "Free parking",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

/** JSON-LD for an individual room type. */
export function roomSchema(room: { name: string; slug: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    description: room.description,
    url: `${site.url}/stays/${room.slug}`,
    containedInPlace: { "@type": "Resort", name: site.name, url: site.url },
  };
}
