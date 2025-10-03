
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary/50 backdrop-blur-sm border-b border-accent shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-highlight" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5.002L10 18.056l7.834-13.054A11.954 11.954 0 0110 1.944zM10 4a9.954 9.954 0 017.071 2.929L10 15.142 2.929 6.929A9.954 9.954 0 0110 4z" clipRule="evenodd" />
            <path d="M10 6a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-light tracking-tight">
            Stealth Surveillance Simulation
          </h1>
        </div>
        <div className="text-xs font-mono text-highlight hidden md:block">
          For Defensive Research & Ethical Analysis
        </div>
      </div>
    </header>
  );
};

export default Header;
