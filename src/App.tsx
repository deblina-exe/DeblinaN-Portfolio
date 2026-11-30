import { useState, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import CursorGlow from "./components/CursorGlow";
import Background from "./components/Background";
import Navigation from "./components/Navigation";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Personality from "./sections/Personality";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // Start at the top on every load so the hero parallax measures from 0,
  // preventing the initial off-center offset that snapped on first scroll.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen onDone={() => { setLoaded(true); window.scrollTo(0, 0); }} />
      <CursorGlow />
      <Background />
      <Navigation />

      <motion.main
        className="app"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <Hero ready={loaded} />
        <About />
        <Personality />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
        <Footer />
      </motion.main>
    </MotionConfig>
  );
}
