import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const categories = [
    { id: "01", title: "Frontend Development", items: skills.frontend },
    { id: "02", title: "Backend Systems", items: skills.backend },
    { id: "03", title: "AI / ML Engineering", items: skills.ml },
    { id: "04", title: "Tools & DevOps", items: skills.tools },
  ];

  return (
    <section id="skills" className="py-32 bg-[#121212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-20 md:mb-32 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative w-full lg:w-auto"
          >
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black text-primary leading-[0.8] tracking-tighter">
              Skills &<br />
              <span className="text-white/10">Expertise</span>
            </h2>
            <div className="mt-8 md:mt-12 max-w-md">
              <p className="text-lg md:text-2xl font-handwriting text-white/40 leading-tight italic">
                "A designer is a visual problem solver with a creative soul."
              </p>
            </div>
          </motion.div>

          <div className="flex flex-wrap gap-2 md:gap-4 justify-start lg:justify-end w-full lg:w-auto">
             <div className="px-4 md:px-6 py-1.5 md:py-2 border border-white/20 rounded-full text-[8px] md:text-[10px] font-black tracking-widest text-white uppercase whitespace-nowrap">Software</div>
             <div className="px-4 md:px-6 py-1.5 md:py-2 border border-white/20 rounded-full text-[8px] md:text-[10px] font-black tracking-widest text-white uppercase whitespace-nowrap">Design Areas</div>
             <div className="px-4 md:px-6 py-1.5 md:py-2 border border-white/20 rounded-full text-[8px] md:text-[10px] font-black tracking-widest text-white uppercase whitespace-nowrap">Additional Skills</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-20 gap-x-12">
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-start gap-8 group"
            >
              <span className="text-sm font-black text-primary border-2 border-primary rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                {category.id}
              </span>
              <div>
                <h3 className="text-xl font-black uppercase tracking-[0.2em] mb-8 text-white group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-4">
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={itemVariants}
                      className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
