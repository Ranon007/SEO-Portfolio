import { motion } from 'motion/react';
import { ShieldCheck, Zap, Database, BarChart3, Binary, Layout } from 'lucide-react';

const coreSkills = [
  { name: "Search Engine Optimization", level: 95 },
  { name: "YouTube Algorithm Strategy", level: 92 },
  { name: "Technical Site Auditing", level: 88 },
  { name: "Conversion Rate Optimization", level: 85 },
  { name: "Data-Driven SEM", level: 90 },
];

const techStack = [
  { name: "SEMrush", icon: <ShieldCheck size={20} />, category: "Analysis" },
  { name: "Ahrefs", icon: <Database size={20} />, category: "Backlinks" },
  { name: "GA4", icon: <BarChart3 size={20} />, category: "Analytics" },
  { name: "GSC", icon: <Binary size={20} />, category: "Search" },
  { name: "YT Studio", icon: <Zap size={20} />, category: "Video" },
  { name: "Hotjar", icon: <Layout size={20} />, category: "UX" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-deep-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Side: Core Proficiency */}
          <div className="lg:col-span-7">
            <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <span className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em]">Core Competencies</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-10 tracking-tighter">
              My <span className="text-gradient">Expertise</span>
            </h2>
            
            <div className="space-y-8">
              {coreSkills.map((skill, index) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{skill.name}</span>
                    <span className="text-[10px] font-mono text-blue-500">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Tool Ecosystem */}
          <div className="lg:col-span-5">
            <div className="card-polish p-8 rounded-2xl h-full flex flex-col">
              <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                <Binary size={14} /> Tools I Use
              </h3>
              
              <div className="grid grid-cols-2 gap-4 flex-grow">
                {techStack.map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02, borderColor: 'rgba(59, 130, 246, 0.5)' }}
                    className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/50 flex flex-col justify-between group transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-500 group-hover:text-blue-400 transition-colors">
                      {tool.icon}
                    </div>
                    <div>
                      <div className="text-[10px] text-blue-500/60 font-mono uppercase tracking-tighter mb-1">{tool.category}</div>
                      <div className="text-sm font-bold text-slate-200">{tool.name}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-800/40 text-[9px] text-slate-600 font-mono uppercase tracking-widest">
                Optimized for the latest search algorithms.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px] -z-10" />
    </section>
  );
}
