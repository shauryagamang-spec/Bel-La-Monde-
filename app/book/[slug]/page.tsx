import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingFlow } from "@/components/booking/flow/BookingFlow";
import { properties } from "@/content/properties";
import { roomsFor } from "@/content/bookingCatalog";

/**
 * Internal booking journey for the templated properties: rooms & rates → guest
 * details (→ CRM) → payment method → confirmation. Riverside keeps its own
 * booking hand-off and is not served here.
 */

// Only slugs that actually have a catalog get a booking page.
const BOOKABLE = properties
  .filter((p) => p.slug !== "riverside" && roomsFor(p.slug).length > 0)
  .map((p) => p.slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKABLE.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  return {
    title: { absolute: property ? `Book — ${property.name}` : "Book" },
    robots: { index: false }, // transactional page; keep out of search results
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!BOOKABLE.includes(slug)) notFound();
  return (
    <Suspense fallback={<div className="min-h-svh bg-forest-950" />}>
      <BookingFlow slug={slug} />
    </Suspense>
  );
}
