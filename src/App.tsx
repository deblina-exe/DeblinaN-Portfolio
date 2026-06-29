import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import CursorGlow from "./components/CursorGlow";
import Background from "./components/Background";
import Navigation from "./components/Navigation";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./sections/Hero";

// Code-split below-the-fold sections to keep first paint light.
const About = lazy(() => import("./sections/About"));
const Personality = lazy(() => import("./sections/Personality"));
const Skills = lazy(() => import("./sections/Skills"));
const Experience = lazy(() => import("./sections/Experience"));
const Projects = lazy(() => import("./sections/Projects"));
const Education = lazy(() => import("./sections/Education"));
const Certifications = lazy(() => import("./sections/Certifications"));
const Achievements = lazy(() => import("./sections/Achievements"));
const Contact = lazy(() => import("./sections/Contact"));
const Footer = lazy(() => import("./sections/Footer"));

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      <CursorGlow />
      <Background />
      <Navigation />

      <motion.main
        className="app"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <Hero />
        <Suspense fallback={null}>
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
        </Suspense>
      </motion.main>
    </>
  );
}
