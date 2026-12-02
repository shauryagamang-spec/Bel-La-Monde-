import { PropertyTemplate } from "@/components/property/PropertyTemplate";
import { propertyMetadata } from "@/lib/seo";

export const metadata = propertyMetadata("blu");

export default function Page() {
  return <PropertyTemplate slug="blu" />;
}
