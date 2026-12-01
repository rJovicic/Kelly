import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Academy } from "./components/Academy";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";

export default function App() {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main">
          Preskoči na sadržaj
        </a>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Services />
          <Academy />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <MobileBar />
      </MotionConfig>
    </LazyMotion>
  );
}
