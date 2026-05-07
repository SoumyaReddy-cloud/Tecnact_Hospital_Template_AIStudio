import { MapPin, Navigation, Car, Train } from 'lucide-react';
import { motion } from 'motion/react';

export default function Map() {
  return (
    <section id="location" className="scroll-mt-32">
      <div className="bg-white rounded-[60px] overflow-hidden border border-slate-100 shadow-2xl shadow-slate-100/50">
        <div className="grid lg:grid-cols-5 h-full min-h-[600px]">
          <div className="lg:col-span-2 p-12 md:p-16 space-y-12 flex flex-col justify-center">
            <div className="space-y-4">
              <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Find Us</p>
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Location & Directions</h2>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Hospital Address</p>
                  <p className="text-slate-500 leading-relaxed mt-1">
                    123 Medical Square, Health City,<br />
                    New Delhi, India - 110001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Parking Info</p>
                  <p className="text-slate-500 leading-relaxed mt-1">
                    Free parking available for patients and visitors. Dedicated emergency entrance.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
                  <Train className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Nearby Landmark</p>
                  <p className="text-slate-500 leading-relaxed mt-1">
                    Adjacent to Health City Metro Station (Exit Gate 3).
                  </p>
                </div>
              </div>
            </div>

            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-center hover:bg-cyan-600 transition-all flex items-center justify-center space-x-2"
            >
              <Navigation className="w-5 h-5" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="lg:col-span-3 bg-slate-100 relative min-h-[400px]">
            {/* Embed fake google map iframe or styled div */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.4813009405!2d77.0688975!3d28.5272803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b34766285%3A0x9da5482ecca928!2sDelhi!5e0!3m2!1sen!2sin!4v1651234567890!5m2!1sen!2sin" 
              className="w-full h-full border-0 grayscale opacity-80 contrast-125"
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
