import type { Metadata } from "next";
import { PolicyPage, policyMetadata } from "@/components/policies/PolicyPage";

export const metadata: Metadata = policyMetadata("payment");

export default function Page() {
  return <PolicyPage policyKey="payment" />;
}
