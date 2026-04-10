import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { MapPin, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative w-full"
          >
            <div className="relative">
               <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black text-primary leading-none tracking-tighter mb-4">
                About
               </h2>
               <span className="absolute right-0 bottom-0 md:bottom-4 text-3xl sm:text-5xl md:text-[6rem] font-handwriting text-white/40 rotate-[-10deg]">
                Me
               </span>
            </div>
            
            <div className="mt-12 md:mt-20 relative max-w-md">
               <p className="text-xl md:text-2xl font-handwriting text-white/60 leading-relaxed italic">
                 "Every design tells a story, let's create yours."
               </p>
               <motion.div 
                 animate={{ y: [0, 10, 0] }}
                 transition={{ repeat: Infinity, duration: 3 }}
                 className="absolute -bottom-16 md:-bottom-20 left-1/4 text-primary opacity-40 hidden xs:block"
               >
                 <svg width="100" height="70" viewBox="0 0 150 100" className="md:w-[150px] md:h-[100px]">
                    <path d="M10 50 Q 75 10 140 50 T 10 90" fill="none" stroke="currentColor" strokeWidth="2" />
                 </svg>
               </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-12"
          >
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-6">Background</h3>
              <p className="text-sm text-white/60 leading-loose font-medium uppercase">
                {personalInfo.about}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-6">Specialties</h3>
                <ul className="text-xs text-white/60 leading-loose font-bold uppercase space-y-2">
                  <li>Full-Stack Development</li>
                  <li>Responsive Web Design</li>
                  <li>UI/UX Strategy</li>
                  <li>API Architecture</li>
                  <li>Machine Learning Prototyping</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-6">Experience</h3>
                <ul className="text-xs text-white/60 leading-loose font-bold uppercase space-y-2">
                  <li>2+ Years Professional Dev</li>
                  <li>Multiple Production Apps</li>
                  <li>Agile Team Collaboration</li>
                  <li>CI/CD & Cloud Deployment</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
