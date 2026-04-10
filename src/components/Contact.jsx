import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { Send, Mail, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-[#121212] relative overflow-hidden">
       {/* Decorative Scribbles */}
       <motion.div 
        animate={{ x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute bottom-20 right-10 text-primary opacity-20 hidden lg:block"
      >
        <svg width="200" height="100" viewBox="0 0 200 100">
          <path d="M0 50 Q 50 0 100 50 T 200 50" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight mb-6">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-white/60 font-medium leading-relaxed max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. Let's build something amazing together.
          </p>
        </motion.div>

        <div className="flex flex-col xl:flex-row gap-16 xl:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full xl:w-1/3 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Direct Contact</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { label: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { label: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}` },
                  { label: "LinkedIn", href: personalInfo.linkedin },
                  { label: "GitHub", href: personalInfo.github },
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 border border-primary/30 rounded-full text-[10px] font-black tracking-widest text-white/80 hover:bg-primary hover:text-black hover:border-primary transition-all uppercase"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full xl:w-2/3 bg-white/[0.03] p-8 md:p-12 rounded-[2.5rem] border border-white/10 backdrop-blur-sm"
          >
            <form className="space-y-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg placeholder:text-white/10"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg placeholder:text-white/10"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Your Message</label>
                <textarea 
                  rows="3"
                  placeholder="Hello, I'd like to talk about..."
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg resize-none placeholder:text-white/10"
                ></textarea>
              </div>

              <button className="group flex items-center gap-6 text-white/90 hover:text-primary transition-all duration-500">
                <span className="text-xl font-black uppercase tracking-[0.2em]">Send Message</span>
                <div className="w-14 h-14 rounded-full border border-primary/40 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                  <Send size={22} className="group-hover:text-black transition-colors" />
                </div>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
