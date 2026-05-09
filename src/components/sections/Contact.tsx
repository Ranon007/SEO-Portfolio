import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, User, Send } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-radial-grid">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <span className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em]">Contact Me</span>
            </div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight"
            >
              Let's Work <br />
              <span className="text-gradient">Together</span>
            </motion.h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-12 max-w-sm">
              Ready to grow your brand? Send me a message and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Email</div>
                  <div className="text-base font-bold">developersourab@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-green-500 group-hover:bg-green-600 group-hover:text-white transition-all">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">WhatsApp</div>
                  <div className="text-base font-bold">+880 1727-094419</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 p-10 rounded-2xl bg-slate-900/40 border border-slate-800/40 shadow-2xl backdrop-blur-xl"
          >
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-8">Send a Message</h4>
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={30} />
                </div>
                <h3 className="text-2xl font-bold mb-2 uppercase tracking-tighter">Message Sent!</h3>
                <p className="text-slate-500 text-sm">I'll get back to you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 space-y-2">
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      className="w-full bg-slate-950 border border-slate-800 text-[11px] px-4 py-3 rounded focus:outline-none focus:border-blue-500 transition-colors uppercase"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <input 
                      type="email" 
                      required
                      placeholder="Your Email"
                      className="w-full bg-slate-950 border border-slate-800 text-[11px] px-4 py-3 rounded focus:outline-none focus:border-blue-500 transition-colors uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <textarea 
                    required
                    placeholder="Tell me about your project or goals..."
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-800 text-[11px] px-4 py-3 rounded focus:outline-none focus:border-blue-500 transition-colors resize-none uppercase"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-slate-100 text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-white transition-all disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
