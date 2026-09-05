import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code } from 'lucide-react';

export default function About() {
  const cards = [
    {
      title: 'EDUCATION',
      icon: <GraduationCap className="w-5 h-5 text-[#7c3aed]" />,
      content: (
        <>
          <p className="font-medium text-white">B.E. Information Technology</p>
          <p className="text-sm text-gray-400">Bannari Amman Institute of Technology</p>
          <p className="text-xs text-gray-500 mt-1">2023 — Present</p>
          <div className="mt-3 inline-block px-2 py-1 bg-[#7c3aed]/20 rounded text-[#d946ef] text-xs font-medium border border-[#7c3aed]/30">
            CGPA: 7.37
          </div>
        </>
      )
    },
    {
      title: 'LOCATION',
      icon: <MapPin className="w-5 h-5 text-[#7c3aed]" />,
      content: (
        <p className="font-medium text-white">Tamil Nadu, India</p>
      )
    },
    {
      title: 'FOCUS',
      icon: <Code className="w-5 h-5 text-[#7c3aed]" />,
      content: (
        <ul className="space-y-1 text-sm text-gray-300">
          <li>Web Development</li>
          <li>Mobile Development</li>
          <li>Software Engineering</li>
        </ul>
      )
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
            ABOUT ME
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 leading-relaxed space-y-6"
          >
            <p>
              I am an Information Technology student with a strong passion for software engineering and scalable application development. 
              Currently pursuing my degree at Bannari Amman Institute of Technology, I focus on creating efficient software solutions 
              that solve real-world problems.
            </p>
            <p>
              My expertise spans across both web and mobile development, allowing me to build comprehensive full-stack applications. 
              I enjoy learning new technologies, participating in hackathons, and constantly pushing my boundaries to build better digital experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/50 transition-colors ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  {card.icon}
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{card.title}</h3>
                </div>
                <div>{card.content}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
