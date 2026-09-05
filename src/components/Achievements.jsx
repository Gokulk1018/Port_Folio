import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: "HACKATHON WINNER",
      event: "Rathinam Hackathon 2026",
      icon: <Trophy className="w-8 h-8 text-[#7c3aed]" />
    },
    {
      title: "INTERNAL SELECTION",
      event: "SIH 2025",
      icon: <Medal className="w-8 h-8 text-[#d946ef]" />
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex items-center space-x-6 p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/30 transition-colors"
            >
              <div className="p-4 bg-black/40 rounded-full border border-white/5">
                {achievement.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight mb-1">{achievement.title}</h3>
                <p className="text-gray-400 font-medium">{achievement.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
