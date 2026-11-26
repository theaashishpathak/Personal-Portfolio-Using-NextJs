import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";

export const metadata: Metadata = {
  title: "Services — Aashish Pathak | Digital Workshop",
  description:
    "Building Ideas Into Real Solutions. Professional WordPress development, custom web applications, performance & SEO, and maintenance services."
};

export default function Page() {
  return <ServicePage />;
}
