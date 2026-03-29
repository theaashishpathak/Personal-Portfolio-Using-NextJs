import React from "react";
import ContactSection from "./ContactSection";
import ContactHero from "./ContactHero";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import FAQSection from "./FAQSection";

export default function ContactUsPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <FAQSection />
    </>
  );
}
