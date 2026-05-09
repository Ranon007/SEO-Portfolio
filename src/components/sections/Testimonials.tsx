import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Thompson",
    role: "CEO, TechFlow",
    text: "Sourab's YouTube strategy completely transformed our channel. Our retention rate jumped by 40% and we crossed 50k subs in 3 months.",
    avatar: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Jenkins",
    role: "Founder, GreenVibe",
    text: "The local SEO optimization worked like magic. We're now consistently in the top 3 of Google Maps for all our main keywords.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "David Chen",
    role: "Marketing Director",
    text: "Professional, data-driven, and results-oriented. The technical SEO audit revealed issues we hadn't noticed for years. Highly recommend.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            What Our <span className="text-gradient">Clients Say</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-slate-950 border border-white/5 relative"
            >
              <Quote className="absolute top-8 right-8 text-brand-blue/20 w-10 h-10" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-cyan text-brand-cyan" />
                ))}
              </div>

              <p className="text-slate-400 mb-8 leading-relaxed">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
