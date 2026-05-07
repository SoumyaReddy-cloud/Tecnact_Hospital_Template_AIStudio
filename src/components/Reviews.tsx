import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageCircle, Send, Quote, Camera, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Review } from '../types';
import { cn } from '../lib/utils';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ patientName: '', rating: 5, comment: '', photoUrl: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      setReviews(docs);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.patientName || !newReview.comment) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        ...newReview,
        date: serverTimestamp()
      });
      setNewReview({ patientName: '', rating: 5, comment: '', photoUrl: '' });
      setShowForm(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div className="space-y-4 text-center md:text-left">
          <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Patient Voices</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">What Our Patients Say</h2>
          <p className="text-slate-500 max-w-xl text-lg leading-relaxed">
            Real stories from real people who trusted us with their health.
          </p>
        </div>
        
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-100 flex items-center space-x-2"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Share Your Experience</span>
        </button>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-8 p-4 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center space-x-2 border border-emerald-100"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-bold">Thank you! Your review has been submitted.</span>
          </motion.div>
        )}

        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-12 overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-100 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
                  <input 
                    required
                    value={newReview.patientName}
                    onChange={e => setNewReview({...newReview, patientName: e.target.value})}
                    placeholder="Your name"
                    className="w-full bg-slate-50 border border-slate-100 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Rating</label>
                  <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-6 py-4 rounded-2xl">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="transition-transform active:scale-125"
                      >
                        <Star className={cn("w-6 h-6", star <= newReview.rating ? "text-amber-400 fill-amber-400" : "text-slate-200")} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Public Comment</label>
                <textarea 
                  required
                  rows={4}
                  value={newReview.comment}
                  onChange={e => setNewReview({...newReview, comment: e.target.value})}
                  placeholder="Share details about your treatment and experience..."
                  className="w-full bg-slate-50 border border-slate-100 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all font-medium resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center space-x-4 text-slate-400">
                  <button type="button" className="flex items-center space-x-2 text-xs font-bold hover:text-cyan-600 transition-colors">
                    <Camera className="w-4 h-4" />
                    <span>ADD PHOTOS</span>
                  </button>
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-cyan-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-100 disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                  <span>{isSubmitting ? 'Submitting...' : 'Post Review'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="bg-white h-64 animate-pulse rounded-[40px] border border-slate-50" />
          ))
        ) : (
          reviews.map((review, idx) => (
            <motion.div
              layout
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[40px] border border-slate-100 relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-cyan-50 opacity-20" />
              
              <div className="flex items-center space-x-1 mb-6">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200")} />
                ))}
              </div>

              <p className="text-slate-600 italic leading-relaxed mb-8 flex-grow">
                "{review.comment}"
              </p>

              <div className="flex items-center space-x-3 pt-6 border-t border-slate-50">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 uppercase font-black text-xs">
                  {review.patientName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 tracking-tight">{review.patientName}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Verified Patient</p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
      
      {reviews.length === 0 && !loading && (
        <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200">
          <p className="text-slate-400 font-medium">No reviews yet. Be the first to share!</p>
        </div>
      )}
    </section>
  );
}
