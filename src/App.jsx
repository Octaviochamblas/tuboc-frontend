import Header from './components/Header';
import BocTransformacion from './components/BocTransformacion';
import ModelosSection from './components/ModelosSection';
import BocDetalle, { CierreBoc } from './components/BocDetalle';
import FAQSection from './components/FAQSection';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileBuyBar from './components/MobileBuyBar';
import CanvasCursor from './components/CanvasCursor';
import useLenis from './hooks/useLenis';
import useTheme from './hooks/useTheme';

function App() {
  useLenis();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <BocTransformacion />
        <ModelosSection />
        <BocDetalle />
        <TrustSection />
        <FAQSection />
        <CierreBoc />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBuyBar />
      <CanvasCursor />
    </>
  );
}

export default App;
