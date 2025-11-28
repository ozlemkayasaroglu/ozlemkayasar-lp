import React from "react";
import Header from "../mocha/components/Header";
import Hero from "../mocha/components/Hero";
import AboutSection from "../mocha/components/AboutSection";
import ProjectsSection from "../mocha/components/ProjectsSection";
import ConferencesSection from "../mocha/components/ConferencesSection";
import ContactSection from "../mocha/components/ContactSection";
import Footer from "../mocha/components/FooterWrapper";

export default function HomePage() {
  return (
    <div>
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ConferencesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
