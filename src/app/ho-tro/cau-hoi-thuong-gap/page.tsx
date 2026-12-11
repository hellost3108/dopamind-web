import type { Metadata } from "next";
import { PolicyPage, policyMetadata } from "@/components/policies/PolicyPage";

export const metadata: Metadata = policyMetadata("faq");

export default function Page() {
  return <PolicyPage policyKey="faq" />;
}
