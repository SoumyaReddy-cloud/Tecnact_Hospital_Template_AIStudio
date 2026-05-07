import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { DEPARTMENTS } from '../constants';
import { Link } from 'react-router-dom';

export default function Departments() {
  return (
    <section id="departments" className="scroll-mt-32">
      <div className="text-center space-y-4 mb-16">
        <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Our Specialties</p>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Departments & Treatments</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Comprehensive medical services provided by our specialized units equipped with the latest technology.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DEPARTMENTS.map((dept, idx) => {
          // @ts-ignore
          const IconComponent = Icons[dept.icon] || Icons.Hospital;
          return (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-card p-8 rounded-[40px]"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-cyan-600 mb-6 shadow-lg shadow-cyan-900/5 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                <IconComponent className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{dept.name}</h3>
              <p className="text-slate-500 line-clamp-2 mb-6 leading-relaxed">
                {dept.description}
              </p>

              <div className="space-y-3 mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Treatments</p>
                <div className="flex flex-wrap gap-2">
                  {dept.treatments.slice(0, 3).map(t => (
                    <span key={t} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-xs font-medium border border-slate-100">
                      {t}
                    </span>
                  ))}
                  {dept.treatments.length > 3 && (
                    <span className="text-xs text-cyan-600 font-bold ml-1">+ More</span>
                  )}
                </div>
              </div>

              <Link 
                to="/book" 
                className="inline-flex items-center space-x-2 text-cyan-600 font-bold text-sm group/btn"
              >
                <span>View Department</span>
                <Icons.ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
