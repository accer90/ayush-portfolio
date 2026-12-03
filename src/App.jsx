import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { PageLoader, ScrollProgressBar } from './components/MotionPrimitives';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeSection from './components/ResumeSection';
import Skills from './components/Skills';
import WhatIBring from './components/WhatIBring';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101114] text-[#F5F3EF] selection:bg-[#648CFF]/30 selection:text-[#F5F3EF]">
        <PageLoader />
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <WhatIBring />
          <Projects />
          <Education />
          <ResumeSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
