import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import RouteSection from './components/RouteSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import CertificateGallery from './components/CertificateGallery';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <RouteSection />
        <SpecialtiesSection />
        <ExperienceSection />
        <SkillsSection />
        <CertificateGallery />
        <ContactSection />
      </main>
    </>
  );
}
