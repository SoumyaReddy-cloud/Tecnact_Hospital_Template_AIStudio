import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Calendar, Star, MessageSquarePlus } from 'lucide-react';
import { DOCTORS } from '../constants';
import { Link } from 'react-router-dom';

export default function Doctors() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const specializations = ['All', ...new Set(DOCTORS.map(d => d.specialization))];

  const filteredDoctors = DOCTORS.filter(d => 
    (filter === 'All' || d.specialization === filter) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section id="doctors" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-4">
          <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Our Medical Team</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Expert Doctors</h2>
          <p className="text-slate-500 max-w-xl text-lg leading-relaxed">
            Meet our highly qualified specialists dedicated to providing top-tier medical care.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-6 py-3 bg-white border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 w-full sm:w-64"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none pl-12 pr-10 py-3 bg-white border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 w-full cursor-pointer"
            >
              {specializations.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredDoctors.map((doctor, idx) => (
            <motion.div
              layout
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-[40px] overflow-hidden border border-slate-100 group hover:shadow-xl hover:shadow-cyan-50 transition-all duration-500"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={doctor.photoUrl} 
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-6 right-6">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-black text-slate-800 tracking-tighter">TOP RATED</span>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">{doctor.specialization}</p>
                  <h3 className="text-white text-xl font-bold">{doctor.name}</h3>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Experience</p>
                    <p className="text-sm font-semibold text-slate-800">{doctor.experience}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Consultation</p>
                    <p className="text-sm font-semibold text-cyan-600">₹{doctor.consultationFee}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-slate-500 bg-slate-50 p-4 rounded-2xl">
                  <Calendar className="w-4 h-4 text-cyan-500" />
                  <span className="text-xs font-medium">{doctor.timing}</span>
                </div>

                <Link 
                  to="/book"
                  className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-sm hover:bg-cyan-600 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-slate-100"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
