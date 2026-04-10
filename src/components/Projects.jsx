import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-[#121212] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-32 relative"
        >
          <div className="relative">
            <h2 className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-black text-primary leading-none tracking-tighter">
              Featured
            </h2>
            <span className="absolute -bottom-6 md:-bottom-10 right-0 lg:right-1/4 text-4xl sm:text-6xl md:text-[8rem] font-handwriting text-white/40 rotate-[-5deg]">
              Work
            </span>
          </div>
          <div className="mt-12 md:mt-20 max-w-xl">
             <p className="text-xl md:text-2xl font-handwriting text-white/60 leading-tight italic">
               "Design is not just what you see, it's how it makes you feel."
             </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 border border-white/10 group-hover:border-primary/50 transition-colors duration-500">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <a href={project.github} target="_blank" rel="noreferrer" className="p-4 bg-primary text-white rounded-full hover:scale-110 transition-transform">
                    <Github size={24} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase">Project 0{idx + 1}</span>
                  <div className="h-px flex-grow mx-4 bg-white/10 group-hover:bg-primary/30 transition-colors"></div>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-sm font-medium text-white/60 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-bold tracking-widest text-white/30 uppercase">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-6">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-[0.2em] text-primary hover:text-white transition-colors flex items-center gap-2">
                    Github <Github size={14} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-[0.2em] text-white/40 hover:text-primary transition-colors flex items-center gap-2">
                    Live Demo <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
