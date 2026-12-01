import type { Metadata } from "next";
import { PropertyWeddings } from "@/components/property/PropertyWeddings";

export const metadata: Metadata = {
  title: { absolute: "Weddings — Bellamonde NH-8, New Delhi" },
  description:
    "The fly-in wedding at Bellamonde NH-8 — minutes from the airport, 60 rooms upstairs, one unforgettable weekend.",
};

export default function Page() {
  return <PropertyWeddings slug="nh8" />;
}
