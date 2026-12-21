import type { Metadata } from "next";
import LegalPage from "@/lib/Legalpage";
 

export const metadata: Metadata = {
  title: "Terms and conditions – MyCourier",
  description: "The terms for using MyCourier services.",
};

export default function TermsPage() {
  return (
    <>
       
        <LegalPage kind="terms" />
     
    </>
  );
}