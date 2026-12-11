import type { Metadata } from "next";
import { PolicyPage, policyMetadata } from "@/components/policies/PolicyPage";

export const metadata: Metadata = policyMetadata("returns");

export default function Page() {
  return <PolicyPage policyKey="returns" />;
}
