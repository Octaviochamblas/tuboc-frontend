import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import VideoIntroSection from './components/VideoIntroSection';
import HeroSection from './components/HeroSection';
import CaseSection from './components/CaseSection';
import ProductSection from './components/ProductSection';
import BenefitsSection from './components/BenefitsSection';
import SpecsSection from './components/SpecsSection';
import WhatsAppButton from './components/WhatsAppButton';
import CanvasCursor from './components/CanvasCursor';
import useLenis from './hooks/useLenis';
import useTheme from './hooks/useTheme';

function PocPage() {
  useLenis();
  const { theme, toggleTheme } = useTheme();

  // La página se monta después de cargar: el salto a /poc.html#seccion se hace aquí.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  // linkBase '/': las anclas del landing (Producto, Preguntas) viven en la home.
  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} linkBase="/" />
      <main>
        {/* Video y hero comparten un solo fondo continuo. */}
        <div className="intro-backdrop">
          <VideoIntroSection />
          <HeroSection />
        </div>
        <BenefitsSection />
        <CaseSection />
        <ProductSection />
        <SpecsSection />
      </main>
      <Footer linkBase="/" />
      <WhatsAppButton />
      <CanvasCursor />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PocPage />
  </StrictMode>
);
