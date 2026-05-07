import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { FACILITIES } from '../constants';

export default function Facilities() {
  return (
    <section id="facilities" className="scroll-mt-32">
      <div className="p-12 md:p-20 glass-dark rounded-[60px] text-white relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -z-0" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-0" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-sm italic">Our Infrastructure</p>
              <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter">
                World-Class <br />
                <span className="text-white/40 font-serif italic font-light">Facilities.</span>
              </h2>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              High-precision equipment and 24/7 care integrated with seamless digital infrastructure.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl">
                <Icons.Clock className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-sm">24/7 Response</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {FACILITIES.map((facility, idx) => {
              // @ts-ignore
              const IconComponent = Icons[facility.icon] || Icons.Plus;
              return (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-white/5 border border-white/5 backdrop-blur-md rounded-[40px] hover:bg-white/10 transition-all duration-500 group"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{facility.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
