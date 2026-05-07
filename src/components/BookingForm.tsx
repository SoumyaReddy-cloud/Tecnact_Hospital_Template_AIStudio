import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { DOCTORS, DEPARTMENTS } from '../constants';
import { cn } from '../lib/utils';

export default function BookingForm() {
  const [form, setForm] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    doctorId: '',
    departmentId: '',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    try {
      await addDoc(collection(db, 'appointments'), {
        ...form,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setStatus('success');
      setForm({
        patientName: '',
        patientPhone: '',
        patientEmail: '',
        doctorId: '',
        departmentId: '',
        date: '',
        time: '',
      });
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto py-24 text-center space-y-8"
      >
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-slate-900">Appointment Requested!</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We have received your request. Our representative will contact you shortly 
            to confirm your appointment via phone and email.
          </p>
        </div>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-cyan-600 transition-all flex items-center justify-center space-x-2 mx-auto"
        >
          <span>Book Another</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Schedule Care</p>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight italic font-serif">Confirm Your Visit.</h2>
        <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">
          Quick and secure appointment booking. Your health is our priority.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass p-8 md:p-16 rounded-[40px] space-y-12">
        {status === 'error' && (
          <div className="p-4 bg-red-50 text-red-700 rounded-2xl flex items-center space-x-3 border border-red-100 italic">
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm font-bold">Failed to submit request. Please try again or call us.</p>
          </div>
        )}

        {/* Patient Details */}
        <section className="space-y-8">
          <div className="flex items-center space-x-4 border-b border-white pb-4">
            <User className="w-6 h-6 text-cyan-600" />
            <h3 className="text-xl font-bold text-slate-900">Patient Information</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
              <div className="relative">
                <input 
                  required
                  value={form.patientName}
                  onChange={e => setForm({...form, patientName: e.target.value})}
                  placeholder="John Doe"
                  className="w-full bg-white/50 border border-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="tel"
                  value={form.patientPhone}
                  onChange={e => setForm({...form, patientPhone: e.target.value})}
                  placeholder="+91 1234567890"
                  className="w-full bg-white/50 border border-white pl-14 pr-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="email"
                  value={form.patientEmail}
                  onChange={e => setForm({...form, patientEmail: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full bg-white/50 border border-white pl-14 pr-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Appointment details */}
        <section className="space-y-8">
          <div className="flex items-center space-x-4 border-b border-white pb-4">
            <Calendar className="w-6 h-6 text-cyan-600" />
            <h3 className="text-xl font-bold text-slate-900">Appointment Details</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Doctor</label>
              <select 
                required
                value={form.doctorId}
                onChange={e => setForm({...form, doctorId: e.target.value})}
                className="w-full bg-white/50 border border-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium appearance-none cursor-pointer"
              >
                <option value="">Select a Doctor</option>
                {DOCTORS.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Department</label>
              <select 
                required
                value={form.departmentId}
                onChange={e => setForm({...form, departmentId: e.target.value})}
                className="w-full bg-white/50 border border-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium appearance-none cursor-pointer"
              >
                <option value="">Select a Department</option>
                {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Date</label>
              <input 
                required
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={form.date}
                onChange={e => setForm({...form, date: e.target.value})}
                className="w-full bg-white/50 border border-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Preferred Time</label>
              <div className="relative">
                <Clock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  required
                  value={form.time}
                  onChange={e => setForm({...form, time: e.target.value})}
                  className="w-full bg-white/50 border border-white pl-14 pr-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/10 transition-all font-medium appearance-none cursor-pointer"
                >
                  <option value="">Choose Timing</option>
                  <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                  <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                  <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                  <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                  <option value="03:00 PM">03:00 PM - 04:00 PM</option>
                  <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-cyan-600 text-white py-6 rounded-3xl font-black text-xl hover:bg-cyan-700 transition-all shadow-2xl shadow-cyan-600/30 disabled:opacity-50 active:scale-95"
        >
          {isSubmitting ? 'Processing...' : 'Book Visit Now'}
        </button>
      </form>
    </div>
  );
}
