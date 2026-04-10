import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data';
import { Award, Star, Zap } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-32 bg-[#121212] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-32 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <h2 className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-black text-primary leading-none tracking-tighter">
                Achieve
              </h2>
              <span className="absolute -bottom-6 md:-bottom-10 right-0 text-4xl sm:text-6xl md:text-[8rem] font-handwriting text-white/40 rotate-[-5deg] whitespace-nowrap">
                -ments
              </span>
            </div>
            <div className="mt-12 md:mt-20">
               <p className="text-xl md:text-2xl font-handwriting text-white/60 max-w-sm italic">
                 "Success is a journey, not a destination."
               </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <svg width="200" height="200" viewBox="0 0 100 100" className="text-primary/20">
               <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 5" />
               <path d="M50 10 L 50 90 M 10 50 L 90 50" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-20">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-8 group"
            >
              <div className="relative flex-shrink-0">
                <span className="text-sm font-black text-primary border-2 border-primary rounded-full w-14 h-14 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
              </div>
              <div className="pt-2">
                <p className="text-base md:text-lg font-medium text-white/70 leading-relaxed group-hover:text-white transition-colors duration-300">
                  {achievement}
                </p>
                <div className="mt-4 w-0 h-1 bg-primary group-hover:w-full transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
