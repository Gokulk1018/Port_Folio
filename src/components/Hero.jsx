import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, Briefcase, Code2, Mail } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import OrbScene from './OrbScene';

const BackgroundStars = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Stars radius={100} depth={50} count={2500} factor={3} saturation={0} fade speed={1} />
    </Canvas>
  </div>
);

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 flex flex-col justify-center overflow-hidden bg-[#0a0a0f]">
      {/* Global Background Elements */}
      <BackgroundStars />
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-[20%] right-[15%] w-[400px] h-[400px] bg-[#7c3aed]/10 blur-[120px] rounded-full" />
         <div className="absolute bottom-[20%] left-[15%] w-[300px] h-[300px] bg-[#d946ef]/5 blur-[100px] rounded-full" />
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        
        {/* Main Two-Column Layout */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-20">
          
          {/* LEFT COLUMN: Text */}
          <div className="w-full md:w-[45%] flex flex-col z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-[#7c3aed] uppercase tracking-widest text-sm md:text-base font-semibold mb-3">
                HELLO, I'M
              </p>
              <h1 className="text-5xl md:text-[72px] lg:text-[82px] font-bold text-white mb-2 md:mb-4 tracking-tight leading-none">
                GOKUL K
              </h1>
              <h2 className="text-2xl md:text-[32px] text-gray-300 font-light mb-6 md:mb-8 tracking-wide">
                Software Developer
              </h2>
              <p className="text-gray-400 text-base md:text-lg max-w-md mb-10 leading-relaxed">
                Information Technology student focused on building modern web and mobile applications.
              </p>
              
              <div className="flex items-center space-x-6">
                <a href="#projects" className="group flex items-center space-x-2 px-7 py-3.5 bg-white text-[#0a0a0f] rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>
          
          {/* RIGHT COLUMN: 3D Orb */}
          <div className="w-full md:w-[50%] h-[380px] md:h-[500px] relative mt-16 md:mt-0 z-10 flex items-center justify-center">
             <OrbScene />
             
             {/* Labels connected to orb */}
             
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1.2, duration: 1 }}
               className="absolute bottom-[15%] left-[5%] flex items-center space-x-3 pointer-events-none hidden md:flex"
             >
               <span className="text-gray-400 text-[9px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full bg-white/5 backdrop-blur-md">
                 Available for opportunities
               </span>
               <div className="w-8 h-[1px] bg-white/10" />
             </motion.div>
          </div>
        </div>

        {/* BOTTOM STATISTICS BAR */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8, duration: 0.8 }}
           className="w-full md:w-[80%] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md z-20 relative"
        >
           <div className="flex flex-col items-center justify-center md:border-r border-white/5 py-2">
             <span className="text-3xl font-bold text-white mb-1">7.37</span>
             <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">CGPA</span>
           </div>
           <div className="flex flex-col items-center justify-center md:border-r border-white/5 py-2">
             <span className="text-3xl font-bold text-white mb-1">2+</span>
             <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Projects</span>
           </div>
           <div className="flex flex-col items-center justify-center md:border-r border-white/5 py-2 mt-4 md:mt-0 border-t md:border-t-0 pt-4 md:pt-2">
             <span className="text-3xl font-bold text-white mb-1">1</span>
             <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Hackathon Win</span>
           </div>
           <div className="flex flex-col items-center justify-center py-2 mt-4 md:mt-0 border-t md:border-t-0 border-white/5 pt-4 md:pt-2">
             <span className="text-3xl font-bold text-white mb-1">4+</span>
             <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Technologies</span>
           </div>
        </motion.div>
        
      </div>
      
      {/* SOCIAL LINKS (Left Edge Desktop) */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden xl:flex flex-col space-y-6 absolute left-8 top-1/2 -translate-y-1/2 z-30"
      >
         <a href="https://github.com/Gokulk1018" className="text-gray-500 hover:text-white transition-colors" title="GitHub"><GitBranch className="w-5 h-5" /></a>
         <a href="https://linkedin.com/in/gokul-k1018" className="text-gray-500 hover:text-white transition-colors" title="LinkedIn"><Briefcase className="w-5 h-5" /></a>
         <a href="https://leetcode.com/u/GOKUL_118_vk" className="text-gray-500 hover:text-white transition-colors" title="LeetCode"><Code2 className="w-5 h-5" /></a>
         <div className="w-[1px] h-12 bg-white/10 mx-auto my-2" />
         <a href="mailto:gokulk.1018@gmail.com" className="text-gray-500 hover:text-white transition-colors" title="Email"><Mail className="w-5 h-5" /></a>
      </motion.div>
      
    </section>
  );
}
