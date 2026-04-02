import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Admin from "./pages/Admin";

// Blueprint Imports
import GymPreview from "./pages/blueprints/GymPreview";
import EcoStorePreview from "./pages/blueprints/EcoStorePreview";
import AcademyPreview from "./pages/blueprints/AcademyPreview";
import ClinicPreview from "./pages/blueprints/ClinicPreview";

// Page Components
const HomePage = () => (
  <>
    <Hero />
    <Services />
    <About />
    <Portfolio limit={2} />
    <Testimonials />
    <Contact />
  </>
);

const AboutPage = () => (
  <div className="pt-24 min-h-screen">
    <About />
    <Testimonials />
  </div>
);

const ServicesPage = () => (
  <div className="pt-24 min-h-screen">
    <Services />
    <Pricing />
  </div>
);

const PortfolioPage = () => (
  <div className="pt-24 min-h-screen">
    <Portfolio />
  </div>
);

const PricingPage = () => (
  <div className="pt-24 min-h-screen">
    <Pricing />
  </div>
);

const ContactPage = () => (
  <div className="pt-24 min-h-screen">
    <Contact />
  </div>
);

function App() {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isBlueprint = pathname.startsWith("/blueprints/");

  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-500/30 selection:text-white">
      {!isBlueprint && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<Admin />} />
          
          {/* Blueprints Library */}
          <Route path="/blueprints/gym" element={<GymPreview />} />
          <Route path="/blueprints/store" element={<EcoStorePreview />} />
          <Route path="/blueprints/academy" element={<AcademyPreview />} />
          <Route path="/blueprints/clinic" element={<ClinicPreview />} />
        </Routes>
      </main>
      {!isBlueprint && <Footer />}
    </div>
  );
}

export default App;
