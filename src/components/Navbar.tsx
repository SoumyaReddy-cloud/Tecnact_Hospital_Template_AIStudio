import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquarePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavbarProps {
  isScrolled: boolean;
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Departments', href: '/#departments' },
    { name: 'Doctors', href: '/#doctors' },
    { name: 'Facilities', href: '/#facilities' },
    { name: 'Gallery', href: '/#gallery' },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      id="main-nav"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6",
        isScrolled ? "bg-white/70 backdrop-blur-md border-b border-cyan-100/50 py-3 shadow-lg shadow-cyan-900/5" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 outline-none group">
          <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-200 group-hover:scale-110 transition-transform">
            <span className="text-xl font-bold">S</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-900 font-bold text-xl leading-tight">Sanjeevani</span>
            <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-semibold leading-none">Hospital</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-slate-600 hover:text-cyan-600 font-medium text-sm transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Link 
            to="/book"
            className="bg-cyan-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-cyan-700 transition-all shadow-md shadow-cyan-100 flex items-center space-x-2"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Book Appointment</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl p-6 md:hidden flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-slate-600 hover:text-cyan-600 font-medium text-lg border-b border-slate-50 pb-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Link 
              to="/book"
              className="bg-cyan-600 text-white px-6 py-4 rounded-2xl text-center font-bold text-lg hover:bg-cyan-700 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Book Appointment
            </Link>
            <a 
              href="tel:+911234567890" 
              className="flex items-center justify-center space-x-2 text-slate-500 py-2"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency: +91 123 456 7890</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
