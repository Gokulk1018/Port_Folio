import React from 'react';
import { motion } from 'framer-motion';
import { Mail, GitBranch, Briefcase, Code2, Phone, ArrowRight } from 'lucide-react';

export default function Contact() {
  const links = [
    { icon: <Mail className="w-5 h-5" />, label: "gokulk.1018@gmail.com", href: "mailto:gokulk.1018@gmail.com" },
    { icon: <GitBranch className="w-5 h-5" />, label: "github.com/Gokulk1018", href: "https://github.com/Gokulk1018" },
    { icon: <Briefcase className="w-5 h-5" />, label: "linkedin.com/in/gokul-k1018", href: "https://linkedin.com/in/gokul-k1018" },
    { icon: <Code2 className="w-5 h-5" />, label: "leetcode.com/u/GOKUL_118_vk", href: "https://leetcode.com/u/GOKUL_118_vk" },
    { icon: <Phone className="w-5 h-5" />, label: "+91 63748 83736", href: "tel:+916374883736" }
  ];

  return (
    <section id="contact" className="py-32 bg-[#05001a] relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-[#7c3aed]/20 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            LET'S BUILD<br/>SOMETHING.
          </h2>
          
          <button className="group mt-8 mb-16 inline-flex items-center space-x-3 px-8 py-4 bg-white text-[#0a0a0f] rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
            <span>GET IN TOUCH</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {links.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-center space-x-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.icon}
                <span className="text-sm font-medium hidden sm:inline">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
