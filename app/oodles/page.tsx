import { PropertyTemplate } from "@/components/property/PropertyTemplate";
import { propertyMetadata } from "@/lib/seo";

export const metadata = propertyMetadata("oodles");

export default function Page() {
  return <PropertyTemplate slug="oodles" />;
}
