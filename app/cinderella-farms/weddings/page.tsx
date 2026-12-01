import type { Metadata } from "next";
import { PropertyWeddings } from "@/components/property/PropertyWeddings";

export const metadata: Metadata = {
  title: { absolute: "Weddings — Cinderella Farms, Chandbagh" },
  description:
    "Estate weddings at Cinderella Farms — a private walled estate in Chandbagh, given over entirely to your day.",
};

export default function Page() {
  return <PropertyWeddings slug="cinderella-farms" />;
}
