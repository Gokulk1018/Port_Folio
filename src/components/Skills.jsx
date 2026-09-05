import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';

const SkillGroup = ({ title, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5, delay }}
    className="mb-12"
  >
    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6">{title}</h3>
    <div className="flex flex-wrap gap-4">
      {skills.map((skill) => (
        <motion.div
          key={skill}
          whileHover={{ y: -5, scale: 1.05 }}
          className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-medium 
                     hover:bg-white/10 hover:border-[#7c3aed]/60 hover:text-white hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]
                     transition-all cursor-default"
        >
          {skill}
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#05001a] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
            TECH STACK
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          <div>
            <SkillGroup title="Languages" skills={skillsData.languages} delay={0.2} />
            <SkillGroup title="Frameworks" skills={skillsData.frameworks} delay={0.3} />
          </div>
          <div>
            <SkillGroup title="Tools" skills={skillsData.tools} delay={0.4} />
            <SkillGroup title="Cloud" skills={skillsData.cloud} delay={0.5} />
          </div>
        </div>
      </div>
    </section>
  );
}
