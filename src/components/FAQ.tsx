import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const faqs = [
  {
    k: 'How do I book an appointment online?',
    v: 'You can book an appointment by clicking the "Book Appointment" button in the navigation bar, selecting your preferred doctor and time slot, and filling in your details.'
  },
  {
    k: 'What are the emergency hours at Sanjeevani?',
    v: 'Our emergency department and ambulance services are available 24/7, including holidays. You can call our emergency line at +91 123 456 7890 anytime.'
  },
  {
    k: 'Do you accept health insurance?',
    v: 'Yes, we accept all major cashless insurance providers and government health schemes. Please check with our TPA desk at the reception for more details.'
  },
  {
    k: 'Is online consultation available?',
    v: 'Yes, we offer video consultations for many specialties. You can request a teleconsultation while booking your appointment.'
  },
  {
    k: 'What are the visiting hours for inpatients?',
    v: 'General ward visiting hours are 10:00 AM - 12:00 PM and 04:00 PM - 06:00 PM. ICU visiting hours are strictly restricted to 05:00 PM - 06:00 PM.'
  }
];

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-32">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8 sticky top-32">
          <div className="space-y-4">
            <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm italic">Common Queries</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight italic font-serif">Frequently Asked Questions.</h2>
          </div>
          <p className="text-slate-500 text-lg leading-relaxed max-w-md">
            Find quick answers to common questions about our services, facilities, and procedures.
          </p>
          <div className="p-8 bg-cyan-600 rounded-[40px] text-white shadow-2xl shadow-cyan-100 flex items-center justify-between group cursor-pointer overflow-hidden relative">
            <div className="relative z-10">
              <p className="font-bold text-xl mb-1">Still have questions?</p>
              <p className="text-white/80 text-sm">Our support team is here to help you 24/7.</p>
            </div>
            <HelpCircle className="w-12 h-12 text-white opacity-20 absolute -right-2 -bottom-2 group-hover:scale-125 transition-transform" />
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={cn(
                "border rounded-[32px] overflow-hidden transition-all duration-500",
                activeIdx === idx ? "bg-white border-cyan-100 shadow-xl shadow-cyan-50/50" : "bg-transparent border-slate-100"
              )}
            >
              <button 
                onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                className="w-full text-left p-8 flex items-center justify-between"
              >
                <span className={cn("font-bold text-lg pr-8 transition-colors", activeIdx === idx ? "text-cyan-600" : "text-slate-800")}>
                  {faq.k}
                </span>
                {activeIdx === idx ? (
                  <Minus className="w-5 h-5 text-cyan-600 shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {activeIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-slate-500 leading-relaxed font-medium">
                      {faq.v}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
