import type { Metadata } from "next";
import LegalPage from "@/lib/Legalpage";


export const metadata: Metadata = {
  title: "Privacy policy – MyCourier",
  description: "How MyCourier collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <LegalPage kind="privacy" />
    </>
  );
}