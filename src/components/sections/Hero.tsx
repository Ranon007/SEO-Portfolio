import { motion } from 'motion/react';
import { ArrowRight, Youtube, Globe, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

const titles = [
  "YouTube Growth Expert",
  "SEO Strategist",
  "Digital Marketer",
  "Growth Hacker"
];

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 80 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-radial-grid">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8">
            <span className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em]">Digital Growth Expert</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter mb-8">
            Rank Your Business <br /> <span className="text-gradient">on Top</span> With My Strategy
          </h1>
          
          <div className="text-lg md:text-xl text-slate-400 mb-10 h-8">
            Expert in <span className="text-white border-r-2 border-brand-cyan pr-1 font-bold">{text}</span>
          </div>

          <p className="text-slate-400 text-base leading-relaxed max-w-sm mb-12">
            Strategic marketing solutions for brands looking to dominate search rankings and scale audience engagement.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-black font-bold border-2 border-white rounded-sm text-xs uppercase tracking-widest transition-all hover:bg-transparent hover:text-white"
            >
              Get a Free Quote
            </motion.a>
            <motion.a
              href="#services"
              className="group flex items-center gap-3 text-xs uppercase font-bold tracking-widest text-slate-400 hover:text-white transition-colors"
            >
              View Services <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>

          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <Youtube size={24} />
            <Globe size={24} />
            <MapPin size={24} />
            <div className="h-px w-20 bg-slate-800 hidden sm:block" />
            <span className="text-sm font-mono uppercase tracking-widest text-slate-600">Featured On</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border border-white/10 group">
             {/* Note: In a real app we'd use a real photo. Using a stylized placeholder for now. */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
              <div className="text-slate-700 font-display text-7xl font-bold opacity-20">SOURAB</div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center mix-blend-overlay opacity-60 transition-transform duration-700 group-hover:scale-110" />
            </div>
            
            {/* Achievement Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-10 bg-slate-900/90 backdrop-blur p-4 rounded-2xl border border-white/10 shadow-2xl z-20"
            >
               <div className="text-brand-cyan font-bold text-xl">1M+</div>
               <div className="text-xs text-slate-400">Reach Generated</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-20 -left-10 bg-slate-900/90 backdrop-blur p-4 rounded-2xl border border-white/10 shadow-2xl z-20"
            >
               <div className="text-brand-blue font-bold text-xl">#1</div>
               <div className="text-xs text-slate-400">SEO Rankings</div>
            </motion.div>
          </div>
          
          {/* Background circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-cyan/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
