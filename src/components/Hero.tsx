import { Search, Phone, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center px-6 overflow-hidden pt-12">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-br from-cyan-500 to-blue-600 -z-10 rounded-bl-[200px] hidden lg:block overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md border border-white px-4 py-2 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-cyan-700 shadow-xl shadow-cyan-900/5">
            <ShieldCheck className="w-3 h-3" />
            <span>Trusted by 50,000+ Patients</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter">
            Compassionate <br />
            <span className="text-cyan-600 font-serif italic font-light drop-shadow-sm">Care.</span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl max-w-xl leading-relaxed">
            Welcome to Sanjeevani Hospital, where cutting-edge technology meets human empathy. 
            Experience world-class healthcare tailored to your needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              id="hero-book-btn"
              to="/book"
              className="bg-cyan-600 text-white px-8 py-5 rounded-3xl font-black text-lg hover:bg-cyan-700 transition-all shadow-2xl shadow-cyan-600/30 flex items-center justify-center space-x-2 group"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              id="emergency-call-btn"
              href="tel:+911234567890" 
              className="bg-white/40 backdrop-blur-md text-slate-800 border border-white px-8 py-5 rounded-3xl font-black text-lg hover:bg-white/60 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-cyan-900/5"
            >
              <Phone className="w-5 h-5 animate-pulse text-red-500" />
              <span>Call Emergency</span>
            </a>
          </div>

          {/* Search bar concept */}
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search treatments or specialists..."
              className="w-full bg-white border border-slate-200 pl-12 pr-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all shadow-sm"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200" 
              alt="Sanjeevani Hospital"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-4">
                <Activity className="w-4 h-4 text-cyan-300" />
                <span className="text-sm font-semibold">Live Patient Support</span>
              </div>
              <p className="text-2xl font-bold">World-Class Facilities</p>
              <p className="opacity-80 text-sm">24/7 Specialized Medical Care</p>
            </div>
          </div>
          {/* Accent decoration */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white rounded-3xl -z-10 shadow-2xl flex items-center justify-center p-8">
            <div className="text-center">
              <p className="text-4xl font-black text-cyan-600">25+</p>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Years of Trust</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
