import { PropertyTemplate } from "@/components/property/PropertyTemplate";
import { propertyMetadata } from "@/lib/seo";

export const metadata = propertyMetadata("cinderella-farms");

export default function Page() {
  return <PropertyTemplate slug="cinderella-farms" />;
}
