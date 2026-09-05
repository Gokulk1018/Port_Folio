import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 bg-[#0a0a0f] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h3 className="text-white font-bold tracking-tight">GOKUL K</h3>
          <p className="text-gray-500 text-sm">Software Developer</p>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-gray-600 text-xs mb-1">Built with React.js & Three.js</p>
          <p className="text-gray-500 text-xs">© 2026 Gokul K</p>
        </div>
      </div>
    </footer>
  );
}
