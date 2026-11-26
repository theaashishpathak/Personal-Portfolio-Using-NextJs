import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Aashish Pathak — Software Developer & WordPress Specialist",
  description:
    "Turning Ideas Into Impact. Software Developer focused on WordPress and modern web technologies, delivering fast, scalable, and production-ready websites."
};

export default function Page() {
  return <HomePage />;
}
