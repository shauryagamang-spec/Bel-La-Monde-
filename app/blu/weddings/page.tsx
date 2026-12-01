import type { Metadata } from "next";
import { PropertyWeddings } from "@/components/property/PropertyWeddings";

export const metadata: Metadata = {
  title: { absolute: "Weddings — Bellamonde Blu, Chattarpur" },
  description:
    "Weddings at Bellamonde Blu — lawns that come alive after dark, minutes from the city. Tell us your date.",
};

export default function Page() {
  return <PropertyWeddings slug="blu" />;
}
