import { motion } from 'motion/react';

const projects = [
  {
    title: "Eco-Tech Solutions",
    category: "Full SEO Overhaul",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    results: "+240% Traffic"
  },
  {
    title: "The Gaming Vault",
    category: "YouTube Growth",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    results: "100K+ Subs"
  },
  {
    title: "Urban Bites",
    category: "Local SEO / GMB",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    results: "#1 Map Pack"
  },
  {
    title: "FitLife Academy",
    category: "Content Strategy",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
    results: "50% Lead Growth"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-4"
            >
              Case <span className="text-gradient">Studies</span>
            </motion.h2>
            <p className="text-slate-400 max-w-lg">
              Proven results across multiple industries. Every project is backed by data and intensive research.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a href="#contact" className="text-brand-cyan font-bold hover:underline">View All Projects →</a>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-end p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="text-brand-cyan text-sm font-mono mb-2">{project.category}</div>
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-display font-bold text-white">{project.title}</h3>
                  <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white text-xs font-bold border border-white/10">
                    {project.results}
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-3xl transition-colors pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
