import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useState } from 'react';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Scroll Progress Logic
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-white min-h-screen text-gray-900 selection:bg-primary-light selection:text-white flex relative">
      <Sidebar />

      {/* Scroll Progress Bar - Vertical Loader */}
      {/* Container/Track */}
      <div className="fixed top-0 bottom-0 left-20 md:left-96 w-1 z-40 hidden md:block">
        <div className="h-full w-full bg-gray-100/50 relative">
          {/* Fill - growing from top */}
          <motion.div
            className="absolute top-0 left-0 w-full bg-primary origin-top"
            style={{ scaleY, height: '100%' }}
          />
        </div>
      </div>

      {/* Main Content Area - pushed to the right by sidebar width */}
      <main className="flex-1 ml-20 md:ml-96 p-0 md:p-8 overflow-x-hidden bg-white relative">
        <Hero />
        <Projects />
        <AboutMe />
        <Footer />
      </main>

      <AnimatePresence>
        {isContactOpen && (
          <Contact onClose={() => setIsContactOpen(false)} />
        )}
      </AnimatePresence>

      {/* Fixed Top Right CTA - now global */}
      <div className="fixed top-8 right-8 z-50">
        <motion.button
          onClick={() => setIsContactOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-none font-bold hover:bg-primary-dark transition-colors shadow-lg"
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex flex-col items-start leading-none">
            <span className="text-xs font-normal opacity-80 uppercase tracking-wide">Work</span>
            <span className="flex items-center gap-1">with me <span className="text-lg">&rarr;</span></span>
          </span>
        </motion.button>
      </div>
    </div>
  );
}

export default App;
