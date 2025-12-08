import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ConferencesSection from "./components/ConferencesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/FooterWrapper";

export default function App() {
  return (
    <div>
      <Header />
      <main>
        <AboutSection />
        <ProjectsSection />
        <ConferencesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
