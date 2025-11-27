import Header from '@/react-app/components/Header';
import Hero from '@/react-app/components/Hero';
import AboutSection from '@/react-app/components/AboutSection';
import ProjectsSection from '@/react-app/components/ProjectsSection';
import ConferencesSection from '@/react-app/components/ConferencesSection';
import ContactSection from '@/react-app/components/ContactSection';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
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
