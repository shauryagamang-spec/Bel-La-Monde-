import type { Metadata } from "next";
import { PropertyWeddings } from "@/components/property/PropertyWeddings";

export const metadata: Metadata = {
  title: { absolute: "Weddings — Bellanta" },
  description:
    "Bellanta opens soon with 44 rooms and gardens made for celebrations — register your date to be married here first.",
};

export default function Page() {
  return <PropertyWeddings slug="bellanta" />;
}
