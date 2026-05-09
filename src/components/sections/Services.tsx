import { motion } from 'motion/react';
import { Youtube, Search, MapPinned, ChevronRight } from 'lucide-react';

const services = [
  {
    title: "Full YouTube Growth",
    description: "End-to-end channel optimization including video SEO, high-CTR thumbnail strategy, and audience retention analysis.",
    icon: <Youtube className="w-8 h-8" />,
    color: "from-red-500/20 to-red-600/20",
    accent: "bg-red-500",
    features: ["CTR Optimization", "Metadata Mining", "V-SEO Strategies"]
  },
  {
    title: "Website SEO",
    description: "Scaling your search visibility through technical audits, semantic keyword research, and high-authority link building.",
    icon: <Search className="w-8 h-8" />,
    color: "from-brand-blue/20 to-blue-600/20",
    accent: "bg-brand-blue",
    features: ["On-Page & Technical", "Backlink Strategy", "Internal Linking"]
  },
  {
    title: "Local SEO Specialist",
    description: "Dominating local search results with optimized GMB profiles, local citations, and proactive review management systems.",
    icon: <MapPinned className="w-8 h-8" />,
    color: "from-brand-cyan/20 to-cyan-600/20",
    accent: "bg-brand-cyan",
    features: ["GMB Optimization", "Citation Audit", "Localized Content"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Our Strategic <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Precision marketing solutions designed to drive traffic, build authority, and scale your digital impact.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-blue-950/50 rounded-lg flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all mb-8 shadow-inner shadow-blue-500/10">
                  {service.icon}
                </div>
                
                <h3 className="text-white font-bold text-base mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-10">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <div className="w-1 h-1 rounded-full bg-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#contact" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-400 group-hover:text-white transition-colors">
                Get Started <ChevronRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
