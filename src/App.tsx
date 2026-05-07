import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import Doctors from './components/Doctors';
import Facilities from './components/Facilities';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import FAQ from './components/FAQ';
import Map from './components/Map';
import WhatsAppButton from './components/WhatsAppButton';
import { cn } from './lib/utils';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-cyan-100 selection:text-cyan-900">
        <Navbar isScrolled={isScrolled} />
        
        <main className="pt-16 md:pt-20">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-24 pb-24"
                >
                  <Hero />
                  <div className="max-w-7xl mx-auto px-6 space-y-32">
                    <About />
                    <Departments />
                    <Facilities />
                    <Doctors />
                    <Gallery />
                    <Reviews />
                    <FAQ />
                    <Map />
                  </div>
                </motion.div>
              } />
              <Route path="/book" element={
                <div className="max-w-4xl mx-auto px-6 py-16">
                  <BookingForm />
                </div>
              } />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
