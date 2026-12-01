import type { Metadata } from "next";
import { PropertyWeddings } from "@/components/property/PropertyWeddings";

export const metadata: Metadata = {
  title: { absolute: "Weddings — Oodles" },
  description:
    "Small wedding, serious table — intimate weddings and receptions at Oodles, built around one unforgettable menu.",
};

export default function Page() {
  return <PropertyWeddings slug="oodles" />;
}
