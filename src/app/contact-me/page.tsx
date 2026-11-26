import type { Metadata } from "next";
import ContactUsPage from "@/components/contact/ContactUsPage";

export const metadata: Metadata = {
  title: "Contact Me — Aashish Pathak | Communication Hub",
  description:
    "Let's Build Something Amazing Together. Get in touch with Aashish Pathak for freelance projects, collaborations, and engineering discussions."
};

export default function Page() {
  return <ContactUsPage />;
}
