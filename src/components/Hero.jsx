import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-[#121212]">
      {/* Decorative scribbles - heart and lines */}
      <motion.div 
        initial={{ rotate: -15, opacity: 0 }}
        animate={{ rotate: -15, opacity: 1 }}
        className="absolute top-1/4 right-[15%] text-primary hidden lg:block"
      >
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M50 80 C 10 50, 10 20, 50 20 C 90 20, 90 50, 50 80" />
        </svg>
      </motion.div>

      <motion.div 
        initial={{ rotate: 15, opacity: 0 }}
        animate={{ rotate: 15, opacity: 1 }}
        className="absolute bottom-1/3 left-[10%] text-primary hidden lg:block"
      >
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M50 80 C 10 50, 10 20, 50 20 C 90 20, 90 50, 50 80" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative inline-block mb-4">
            <div className="relative">
              <span className="absolute -left-12 md:-left-16 top-0 text-3xl md:text-5xl font-handwriting text-white/40 -rotate-12 hidden xs:block">
                My
              </span>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black leading-none tracking-tighter text-primary">
                Portfolio.
              </h1>
            </div>
          </div>

          <div className="mt-8 mb-12 relative max-w-xl mx-auto">
             <div className="mb-8 md:mb-12">
               <motion.span 
                 className="text-sm font-bold tracking-[0.3em] uppercase text-white/60 block"
               >
                 {personalInfo.role.split('').map((char, i) => (
                   <motion.span
                     key={i}
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 0.5 + i * 0.08, duration: 0.1 }}
                   >
                     {char}
                   </motion.span>
                 ))}
                 <motion.span
                   animate={{ opacity: [1, 0] }}
                   transition={{ repeat: Infinity, duration: 0.8 }}
                   className="inline-block w-[1px] h-3 bg-primary/40 ml-1"
                 />
               </motion.span>
             </div>
             
             <div className="relative pb-12">
                <p className="text-xl md:text-3xl lg:text-4xl font-handwriting text-white/60 leading-tight rotate-[-2deg] mb-8 md:mb-12 px-4">
                  "{personalInfo.tagline.replace('.', '')}, it's how it makes you feel."
                </p>
                <div className="absolute right-0 bottom-0 border border-primary/60 rounded-full px-4 md:px-6 py-1 md:py-2 rotate-3 hidden sm:block">
                  <span className="text-xs md:text-sm font-bold tracking-widest text-primary">2025 - 2026</span>
                </div>
             </div>
          </div>

          <div className="flex flex-row items-center justify-center gap-4 md:gap-6 mt-12 md:mt-16 px-4">
            <a href="#projects" className="px-6 sm:px-10 py-3 md:py-4 bg-primary text-white rounded-full font-black text-[10px] sm:text-xs md:text-sm uppercase tracking-widest hover:scale-105 transition-transform text-center whitespace-nowrap">
              View Work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="px-6 sm:px-10 py-3 md:py-4 border-2 border-white/20 text-white rounded-full font-black text-[10px] sm:text-xs md:text-sm uppercase tracking-widest hover:border-primary transition-colors text-center whitespace-nowrap">
              View Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
