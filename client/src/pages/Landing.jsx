import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import About from '../components/landing/About';
import AudienceCards from '../components/landing/AudienceCards';
import Contact from '../components/landing/Contact';
import CTA from '../components/landing/CTA';
import Features from '../components/landing/Features';
import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import TrustMarquee from '../components/landing/TrustMarquee';
import WhyChoose from '../components/landing/WhyChoose';

/**
 * Main long-scrolling landing page for LexAI.
 */
export default function Landing() {
  const location = useLocation();

  // Scroll smoothly to target section when arriving via a hash link (e.g. /#features)
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <TrustMarquee />
        <AudienceCards />
        <Features />
        <HowItWorks />
        <WhyChoose />
        <About />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
