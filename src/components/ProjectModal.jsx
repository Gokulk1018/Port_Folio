import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LaughTailVisual, EmployeeOnboardingVisual } from './ProjectVisuals';

export default function ProjectModal({ isOpen, onClose, project }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  const isLaughTail = project.id === '01';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0f]/90 backdrop-blur-md z-[100]"
          />
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
              className="w-full max-w-6xl max-h-[90vh] bg-[#0a0a0f] border border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_80px_rgba(124,58,237,0.15)] pointer-events-auto"
            >
              {/* Left Column: Visuals */}
              <div className="w-full md:w-[55%] h-[350px] md:h-auto bg-[#05001a] relative border-b md:border-b-0 md:border-r border-white/5">
                {isLaughTail ? <LaughTailVisual /> : <EmployeeOnboardingVisual />}
              </div>

              {/* Right Column: Content */}
              <div className="w-full md:w-[45%] h-full flex flex-col overflow-y-auto">
                <div className="sticky top-0 right-0 p-6 flex justify-end z-10 bg-gradient-to-b from-[#0a0a0f] to-transparent">
                  <button 
                    onClick={onClose}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors border border-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-8 md:p-10 pt-0">
                  <span className="text-[#7c3aed] text-xs font-bold tracking-widest uppercase mb-2 block">
                    {project.type}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                    {project.title}
                  </h2>
                  
                  <div className="space-y-8">
                    <section>
                      <h3 className="text-sm font-bold text-white mb-3">Overview</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </section>
                    
                    <section>
                      <h3 className="text-sm font-bold text-white mb-3">Key Features</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-400">
                            <span className="text-[#d946ef] mr-2 mt-0.5">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </section>
                    
                    <section>
                      <h3 className="text-sm font-bold text-white mb-3">Technologies</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-[10px] font-bold tracking-wide uppercase border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
