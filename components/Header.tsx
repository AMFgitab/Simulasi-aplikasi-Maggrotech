import React from 'react';
import { MaggrotechLogo } from './icons/MaggrotechLogo';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <MaggrotechLogo className="h-10 w-auto" />
          </div>
          <div className="flex items-center">
             <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-300">System Normal</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;