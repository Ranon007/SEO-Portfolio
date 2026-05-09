import { motion } from 'motion/react';
import { Target, TrendingUp, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600" alt="About Sourab" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl bg-brand-blue flex flex-col items-center justify-center text-white p-6 text-center">
                 <Award className="w-10 h-10 mb-4" />
                 <div className="font-display font-bold text-xl uppercase tracking-tighter">Google Certified</div>
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="aspect-square rounded-3xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center p-6 text-center">
                 <Target className="w-10 h-10 mb-4 text-brand-cyan" />
                 <div className="font-display font-bold text-xl uppercase tracking-tighter">100% Focused</div>
              </div>
              <div className="aspect-[4/5] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600" alt="Marketing Meeting" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-brand-cyan font-mono text-sm uppercase mb-4 tracking-widest">About Me</div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Sourab Datta: <span className="text-gradient">Data Intelligence</span>
              </h2>
              <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                As a freelance digital marketer, I don't just look for vanity metrics. I focus on what moves the needle for your business—ROI, conversions, and long-term brand authority.
              </p>
              <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                With over 5 years of experience, I've helped creators cross the 100K sub mark and businesses dominate the first page of Google. My approach is rooted in transparency, strategy, and relentless optimization.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue flex-shrink-0">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Growth Mindset</h4>
                    <p className="text-sm text-slate-500">Always iterating based on live data and trends.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-cyan flex-shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Targeted Ads</h4>
                    <p className="text-sm text-slate-500">Precision audience targeting for maximum ROI.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
