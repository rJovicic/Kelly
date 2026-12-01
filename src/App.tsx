import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Academy } from "./components/Academy";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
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
      </MotionConfig>
    </LazyMotion>
  );
}
