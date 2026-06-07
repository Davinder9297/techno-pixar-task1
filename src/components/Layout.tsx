import React, { useState } from 'react';
import { FileText, User, Menu, X } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50 flex font-sans selection:bg-primary-500 selection:text-white flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden bg-slate-950 text-white p-4 flex items-center justify-between sticky top-0 z-[60] shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-white p-1 rounded-lg shadow-lg transform -rotate-3">
            <img src="/logo.png" alt="TechnoPixar" className="h-6 w-6 object-contain" />
          </div>
          <span className="text-lg font-black tracking-tighter uppercase leading-none block">Techno<span className="text-primary-500">Pixar</span></span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-slate-900 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[70] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop & Mobile */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-64 bg-slate-950 text-white flex-col z-[80] shadow-xl transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:flex
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-lg shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <img src="/logo.png" alt="TechnoPixar" className="h-8 w-8 object-contain" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter uppercase leading-none block">Techno<span className="text-primary-500">Pixar</span></span>
            <span className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em]">Smart Billing</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary-600/10 text-primary-400 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all border border-primary-500/10 group">
            <FileText className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>Dashboard</span>
          </a>
        </nav>

        <div className="p-6 border-t border-slate-900 bg-black/20">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800 shadow-inner">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-slate-700 shadow-lg">
              <User className="h-6 w-6 text-slate-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-white truncate">Admin User</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Premium</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto overflow-x-hidden">
          <div className="max-w-[1200px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
