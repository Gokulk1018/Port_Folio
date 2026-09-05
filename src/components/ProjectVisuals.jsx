import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, User, CheckCircle2, FileText, Activity } from 'lucide-react';

export const LaughTailVisual = () => {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center overflow-hidden bg-transparent perspective-1000">
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-64 h-64 bg-[#7c3aed]/15 rounded-full blur-[80px]" />
        <div className="w-48 h-48 bg-[#d946ef]/15 rounded-full blur-[60px] translate-x-12 translate-y-12" />
      </motion.div>

      {/* Floating Elements */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute top-8 left-4 md:left-8 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl flex items-center gap-2 z-30"
      >
        <div className="w-2 h-2 rounded-full bg-[#d946ef] animate-pulse" />
        <span className="text-[10px] font-bold text-white tracking-widest uppercase whitespace-nowrap">AI Recommendation</span>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-12 right-4 md:right-8 px-4 py-2 bg-[#7c3aed]/20 backdrop-blur-md rounded-xl border border-[#7c3aed]/40 shadow-xl flex items-center gap-2 z-30"
      >
        <span className="text-[10px] font-bold text-[#d946ef] tracking-widest uppercase whitespace-nowrap">₹50,000 Budget</span>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute top-1/4 right-8 md:right-12 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-xl flex items-center justify-center z-30"
      >
        <MapPin className="w-4 h-4 text-white" />
      </motion.div>

      {/* Phones Container */}
      <div className="relative flex items-center justify-center w-full h-[320px] group-hover:scale-[1.02] transition-transform duration-700">
        
        {/* Left Phone */}
        <motion.div
          initial={{ opacity: 0, x: 50, y: 20, rotate: -5 }}
          whileInView={{ opacity: 1, x: -80, y: 20, rotate: -10 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="absolute w-[130px] h-[260px] bg-[#120f26] rounded-[1.5rem] border-[3px] border-gray-800 shadow-2xl overflow-hidden z-10 hidden sm:block"
        >
          <div className="absolute top-0 inset-x-0 h-3 bg-gray-800 rounded-b-lg w-1/2 mx-auto" />
          <div className="p-3 pt-6 space-y-3">
            <div className="h-20 w-full bg-gradient-to-br from-[#7c3aed]/40 to-[#d946ef]/40 rounded-xl" />
            <div className="h-2 w-3/4 bg-white/20 rounded" />
            <div className="h-1.5 w-1/2 bg-white/10 rounded" />
            <div className="space-y-2 mt-4">
              <div className="h-8 w-full bg-white/5 rounded-lg flex items-center p-2 gap-2">
                <div className="w-5 h-5 rounded bg-[#7c3aed]/40" />
                <div className="h-1.5 w-1/2 bg-white/20 rounded" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Phone */}
        <motion.div
          initial={{ opacity: 0, x: -50, y: 20, rotate: 5 }}
          whileInView={{ opacity: 1, x: 80, y: 20, rotate: 10 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="absolute w-[130px] h-[260px] bg-[#120f26] rounded-[1.5rem] border-[3px] border-gray-800 shadow-2xl overflow-hidden z-10 hidden sm:block"
        >
          <div className="absolute top-0 inset-x-0 h-3 bg-gray-800 rounded-b-lg w-1/2 mx-auto" />
          <div className="p-3 pt-6 space-y-3">
            <div className="flex justify-between items-center mb-4">
              <div className="w-5 h-5 rounded-full bg-white/10" />
              <div className="w-5 h-5 rounded-full bg-white/10" />
            </div>
            <div className="space-y-2">
              <div className="h-14 w-full bg-white/5 rounded-xl" />
              <div className="h-14 w-full bg-white/5 rounded-xl" />
              <div className="h-14 w-full bg-white/5 rounded-xl" />
            </div>
          </div>
        </motion.div>

        {/* Center Main Phone */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute w-[150px] md:w-[160px] h-[300px] md:h-[320px] bg-[#1a153a] rounded-[2rem] border-4 border-gray-700 shadow-2xl overflow-hidden z-20 group-hover:-translate-y-4 transition-transform duration-500"
        >
          {/* Notch */}
          <div className="absolute top-0 inset-x-0 h-4 bg-gray-700 rounded-b-xl w-[40%] mx-auto z-10" />
          
          {/* Screen Content */}
          <div className="relative h-full w-full bg-gradient-to-b from-[#1a153a] to-[#0a0a0f] p-4 pt-6">
            <div className="flex justify-between items-center mb-4 mt-2">
              <div className="text-white text-[9px] font-bold tracking-wider">LAUGH-TAIL</div>
              <div className="w-5 h-5 rounded-full bg-[#7c3aed]/30 flex items-center justify-center">
                <User className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            
            <div className="relative w-full h-7 bg-white/10 rounded-full mb-4 flex items-center px-3">
              <Search className="w-2.5 h-2.5 text-gray-400" />
              <div className="ml-2 h-1 w-1/2 bg-gray-400/50 rounded" />
            </div>

            <div className="space-y-3">
              <div className="w-full h-28 bg-gradient-to-br from-blue-500/40 via-purple-500/40 to-pink-500/40 rounded-2xl relative overflow-hidden">
                <div className="absolute bottom-2 left-2 right-2 backdrop-blur-md bg-black/40 rounded-lg p-2">
                  <div className="h-1.5 w-2/3 bg-white/80 rounded mb-1" />
                  <div className="h-1 w-1/3 bg-white/50 rounded" />
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1/2 h-16 bg-white/5 rounded-xl p-2 flex flex-col justify-end">
                  <div className="h-1.5 w-full bg-white/30 rounded mb-1" />
                  <div className="h-1 w-1/2 bg-white/20 rounded" />
                </div>
                <div className="w-1/2 h-16 bg-white/5 rounded-xl p-2 flex flex-col justify-end">
                  <div className="h-1.5 w-full bg-white/30 rounded mb-1" />
                  <div className="h-1 w-1/2 bg-white/20 rounded" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const EmployeeOnboardingVisual = () => {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center overflow-hidden bg-transparent perspective-1000 p-4 md:p-8">
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-72 h-72 bg-[#d946ef]/15 rounded-full blur-[80px]" />
        <div className="w-56 h-56 bg-[#7c3aed]/15 rounded-full blur-[60px] -translate-x-16" />
      </motion.div>

      {/* Floating Cards */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute top-1/4 left-2 md:left-4 px-3 py-2 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 shadow-xl flex items-center gap-2 z-30 group-hover:-translate-y-2 transition-transform duration-500"
      >
        <div className="p-1.5 bg-[#7c3aed]/20 rounded-lg">
          <FileText className="w-3 h-3 text-[#7c3aed]" />
        </div>
        <div>
          <div className="text-[8px] text-gray-400 font-medium">Offer Letter</div>
          <div className="text-[10px] font-bold text-white">Sent & Accepted</div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-1/4 right-2 md:right-4 px-3 py-2 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 shadow-xl flex items-center gap-2 z-30 group-hover:-translate-y-2 transition-transform duration-500"
      >
        <div className="p-1.5 bg-[#d946ef]/20 rounded-lg">
          <CheckCircle2 className="w-3 h-3 text-[#d946ef]" />
        </div>
        <div>
          <div className="text-[8px] text-gray-400 font-medium">Verification</div>
          <div className="text-[10px] font-bold text-white">Completed</div>
        </div>
      </motion.div>

      {/* Laptop Container */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[400px] group-hover:scale-[1.02] group-hover:rotate-x-2 transition-all duration-700 z-20"
      >
        {/* Laptop Screen */}
        <div className="w-full aspect-[16/10] bg-[#12121a] rounded-t-xl border-8 border-gray-800 shadow-2xl relative overflow-hidden flex">
          
          {/* Sidebar */}
          <div className="w-1/4 h-full bg-[#0a0a0f] border-r border-white/5 p-3 flex flex-col gap-3">
            <div className="w-8 h-2.5 bg-gradient-to-r from-[#7c3aed] to-[#d946ef] rounded-sm mb-2" />
            <div className="w-full h-1.5 bg-white/10 rounded-sm" />
            <div className="w-3/4 h-1.5 bg-white/5 rounded-sm" />
            <div className="w-5/6 h-1.5 bg-white/5 rounded-sm" />
            <div className="w-full h-1.5 bg-white/5 rounded-sm" />
          </div>

          {/* Main Dashboard */}
          <div className="w-3/4 h-full p-3 flex flex-col gap-2">
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="w-16 h-1.5 bg-white/20 rounded-sm" />
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
              </div>
            </div>

            {/* Top Cards */}
            <div className="flex gap-2">
              <div className="flex-1 bg-white/5 rounded-lg p-2">
                <div className="w-4 h-4 mb-1.5 rounded bg-[#7c3aed]/20 flex items-center justify-center">
                  <User className="w-2 h-2 text-[#7c3aed]" />
                </div>
                <div className="text-[7px] text-gray-400 whitespace-nowrap">New Employees</div>
                <div className="text-[10px] font-bold text-white mt-0.5">24</div>
              </div>
              <div className="flex-1 bg-white/5 rounded-lg p-2">
                <div className="w-4 h-4 mb-1.5 rounded bg-[#d946ef]/20 flex items-center justify-center">
                  <Activity className="w-2 h-2 text-[#d946ef]" />
                </div>
                <div className="text-[7px] text-gray-400 whitespace-nowrap">In Progress</div>
                <div className="text-[10px] font-bold text-white mt-0.5">12</div>
              </div>
            </div>

            {/* Chart / List Area */}
            <div className="flex-1 bg-white/5 rounded-lg p-3 flex gap-4">
               <div className="w-1/2 flex flex-col justify-end gap-1">
                 <div className="text-[7px] text-gray-400 mb-1">Onboarding Progress</div>
                 {/* Progress Bars */}
                 <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: '75%' }}
                     transition={{ delay: 1, duration: 1 }}
                     className="h-full bg-[#7c3aed]" 
                   />
                 </div>
                 <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: '45%' }}
                     transition={{ delay: 1, duration: 1 }}
                     className="h-full bg-[#d946ef]" 
                   />
                 </div>
                 <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: '90%' }}
                     transition={{ delay: 1, duration: 1 }}
                     className="h-full bg-[#7c3aed]" 
                   />
                 </div>
               </div>
               
               <div className="w-1/2 space-y-1.5 flex flex-col justify-end">
                  <div className="w-full h-3 bg-white/5 rounded flex items-center px-1 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-8 h-[2px] bg-white/20 rounded" />
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded flex items-center px-1 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-10 h-[2px] bg-white/20 rounded" />
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded flex items-center px-1 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="w-6 h-[2px] bg-white/20 rounded" />
                  </div>
               </div>
            </div>

          </div>
        </div>

        {/* Laptop Base */}
        <div className="w-[110%] -ml-[5%] h-3 bg-[#4a4a5a] rounded-b-xl relative shadow-2xl z-20">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gray-400 rounded-t-sm" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/6 h-1 bg-[#2a2a35] rounded-b-sm" />
        </div>
      </motion.div>
    </div>
  );
};
