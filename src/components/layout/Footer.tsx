import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 px-6 md:px-10 py-10 border-t border-slate-800/40 mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-[10px] text-slate-600 font-mono tracking-widest uppercase text-center md:text-left">
          © {new Date().getFullYear()} SOURAB DATTA. All rights reserved.
        </div>
        
        <div className="flex items-center gap-4">
          {[
            { icon: <Facebook size={18} />, href: 'https://www.facebook.com/Itz.SouRab.007', name: 'Facebook' },
            { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/sourab-datta007/', name: 'Linkedin' },
            { icon: <Instagram size={18} />, href: 'https://www.instagram.com/_sourab_007_/', name: 'Instagram' }
          ].map((social) => (
            <a 
              key={social.name} 
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
          <div className="w-[1px] h-6 bg-slate-800 mx-2 hidden md:block" />
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
          >
            TOP <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
