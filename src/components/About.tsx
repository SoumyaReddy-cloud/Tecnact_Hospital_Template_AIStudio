import { Users, Bed, Calendar, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Specialist Doctors', value: '150+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Hospital Beds', value: '500+', icon: Bed, iconColor: 'text-cyan-600', bg: 'bg-cyan-50' },
  { label: 'Annual Patients', value: '50K+', icon: Calendar, iconColor: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Excellence Awards', value: '25+', icon: Award, iconColor: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function About() {
  return (
    <section id="about" className="py-12">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000" 
              alt="Healthcare Excellence"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-cyan-100/40 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-dashed border-cyan-200 rounded-[60px] -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">About Sanjeevani</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              A Legacy of <span className="text-cyan-600 italic">Excellence</span> & Care.
            </h2>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed">
            Founded with a vision to provide world-class medical facilities to every individual, 
            Sanjeevani Hospital has been at the forefront of medical innovation for over 25 years. 
            Our patient-first approach ensures that care is not just clinical, but compassionate.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            {stats.map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-[32px] glass-card"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-cyan-900/5", stat.bg)}>
                  <stat.icon className={cn("w-6 h-6", stat.iconColor || stat.color)} />
                </div>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                <p className="text-slate-500 text-[10px] font-bold mt-1 uppercase tracking-[0.2em]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
