import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-100">
              <span className="text-xl font-bold">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 font-bold text-xl leading-tight">Sanjeevani</span>
              <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold leading-none">Hospital</span>
            </div>
          </Link>
          <p className="text-slate-500 leading-relaxed font-medium">
            Providing compassionate, world-class healthcare for over 25 years. 
            Trusted by thousands for medical excellence and advanced treatment.
          </p>
          <div className="flex items-center space-x-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-cyan-600 hover:text-white transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-slate-900 font-bold text-lg tracking-tight">Quick Links</h3>
          <ul className="space-y-4">
            {['Home', 'Departments', 'Doctors', 'Facilities', 'Gallery', 'Book Appointment'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-slate-500 hover:text-cyan-600 transition-colors font-medium">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <h3 className="text-slate-900 font-bold text-lg tracking-tight">Departments</h3>
          <ul className="space-y-4 text-slate-500 font-medium">
            <li>Cardiology</li>
            <li>Neurology</li>
            <li>Orthopedics</li>
            <li>Pediatrics</li>
            <li>Emergency Care</li>
            <li>Diagnostics</li>
          </ul>
        </div>

        <div className="space-y-8">
          <h3 className="text-slate-900 font-bold text-lg tracking-tight">Contact Info</h3>
          <ul className="space-y-6">
            <li className="flex items-start space-x-4">
              <MapPin className="w-5 h-5 text-cyan-600 shrink-0" />
              <span className="text-slate-500 font-medium">123 Medical Square, Health City, New Delhi - 110001</span>
            </li>
            <li className="flex items-center space-x-4">
              <Phone className="w-5 h-5 text-cyan-600 shrink-0" />
              <span className="text-slate-500 font-medium">+91 123 456 7890</span>
            </li>
            <li className="flex items-center space-x-4">
              <Mail className="w-5 h-5 text-cyan-600 shrink-0" />
              <span className="text-slate-500 font-medium">care@sanjeevani.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-400 text-sm font-medium">
          © 2024 Sanjeevani Hospital. All rights reserved.
        </p>
        <div className="flex items-center space-x-8 text-slate-400 text-sm font-medium">
          <a href="#" className="hover:text-cyan-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Terms of Use</a>
          <span className="flex items-center space-x-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>for Care</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
