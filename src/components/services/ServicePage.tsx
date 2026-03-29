import React from "react";
import ServicesCards from "./ServicesCards";
import ServicesHero from "./ServicesHero";
import ServiceStats from "./ServicesStats";
import ServicesGrid from "./ServicesGrid";
import ProcessSection from "./ProcessSection";

import CTASection from "./CTASection";

export default function ServicePage() {
  return (
    <>
      <ServicesHero />
      <ServiceStats />
      <ServicesGrid />
      <ProcessSection />

      <CTASection />
    </>
  );
}
