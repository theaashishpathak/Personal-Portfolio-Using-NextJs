"use client";

import Header from "../components/Header";
import Home from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import TechStack from "../components/TechStack";
import Projects from "../components/Projects";
import Achievements from "../components/Achievements";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Services from "@/components/Services";

export default function Page() {
  return (
    <>
      <Header />
      <Home />
      <Experience />
      <Education />
      <TechStack />
      <Projects />
      <Services />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
