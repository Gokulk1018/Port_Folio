import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';
import { LaughTailVisual, EmployeeOnboardingVisual } from './ProjectVisuals';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 bg-[#0a0a0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
            SELECTED PROJECTS
          </h2>
        </motion.div>

        <div className="space-y-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="group relative flex flex-col md:flex-row bg-[#120f26]/30 border border-[#7c3aed]/20 rounded-[2rem] overflow-hidden hover:border-[#7c3aed]/50 hover:-translate-y-2 hover:shadow-[0_10px_40px_-15px_rgba(124,58,237,0.3)] transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-between z-10 bg-[#0a0a0f]/60 backdrop-blur-sm">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-2xl font-light text-gray-500">{project.id}</span>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{project.title}</h3>
                  </div>
                  
                  <p className="text-[10px] font-bold text-[#7c3aed] uppercase tracking-widest mb-4">
                    {project.type}
                  </p>
                  
                  <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start">
                        <span className="text-[#d946ef] mr-2 mt-0.5">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 mb-8 hidden md:flex">
                     {project.tags.map((tag, i) => (
                       <span key={i} className="text-[10px] text-gray-400 font-bold uppercase tracking-wide bg-white/5 border border-white/10 px-2 py-1 rounded">
                         {tag}
                       </span>
                     ))}
                  </div>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center space-x-2 text-white font-medium hover:text-[#d946ef] transition-colors w-fit group/btn"
                >
                  <span className="text-sm tracking-wide">VIEW PROJECT</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </div>
              
              <div className="w-full md:w-[55%] relative bg-[#05001a] min-h-[350px] md:min-h-full border-t md:border-t-0 md:border-l border-white/5 overflow-hidden flex items-center justify-center pointer-events-none md:pointer-events-auto">
                {project.id === '01' ? <LaughTailVisual /> : <EmployeeOnboardingVisual />}
                
                {/* Mobile Tags overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 md:hidden flex flex-wrap gap-2 justify-center bg-gradient-to-t from-[#05001a] to-transparent z-40 pointer-events-none">
                  {project.tags.map((tag, i) => (
                     <span key={i} className="text-[9px] text-gray-300 font-bold tracking-widest uppercase bg-black/60 backdrop-blur-md border border-white/10 px-2 py-1 rounded-full">
                       {tag}
                     </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <ProjectModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </section>
  );
}
