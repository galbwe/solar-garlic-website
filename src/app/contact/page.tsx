import type { Metadata } from "next";

import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
