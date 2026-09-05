import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0a0a0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
            EXPERIENCE
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12 pb-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-4 h-4 bg-[#0a0a0f] border-2 border-[#7c3aed] rounded-full -left-[9px] top-1.5" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-xl font-bold text-white tracking-tight">{exp.title}</h3>
                <span className="text-sm text-gray-500 font-mono mt-1 md:mt-0">{exp.date}</span>
              </div>
              
              <h4 className="text-[#d946ef] font-medium mb-4">{exp.role}</h4>
              
              <p className="text-gray-400 mb-6 leading-relaxed max-w-3xl">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((highlight, i) => (
                  <span 
                    key={i}
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      highlight === 'WINNER' 
                        ? 'bg-gradient-to-r from-[#7c3aed] to-[#d946ef] text-white'
                        : 'bg-white/5 text-gray-300 border border-white/10'
                    }`}
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
