
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
      <footer className="text-center p-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Maggrotech. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
