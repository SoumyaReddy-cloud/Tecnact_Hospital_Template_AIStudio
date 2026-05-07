import { motion } from 'motion/react';

const images = [
  { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600', title: 'Modern Reception' },
  { url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600', title: 'Specialized Ward' },
  { url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600', title: 'Advanced Lab' },
  { url: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=600', title: 'Emergency Room' },
  { url: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600', title: 'Operation Theatre' },
  { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600', title: 'Patient Recovery' }
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-32">
      <div className="text-center space-y-4 mb-16">
        <p className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-sm">Visual Tour</p>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Patient Environment</h2>
        <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">
          Clean, modern, and high-tech spaces designed for healing and comfort.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative aspect-square rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            <img 
              src={img.url} 
              alt={img.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <p className="text-white font-bold text-lg">{img.title}</p>
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mt-1">Sanjeevani Hospital</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
