import React, { useState } from 'react';
import { Menu, Search, X, Phone, Mail, ShieldCheck, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { motion, AnimatePresence } from 'motion/react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm font-sans z-50 relative">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 md:px-8 flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-red-500" />
            <span>GSA Schedule: 47QSMA20D08Q</span>
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline">CAGE: 7F3A1</span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline">UEI: H9K2L3M4N5P6</span>
        </div>
        <div className="flex gap-4">
          <a href="tel:+18005550199" className="hover:text-white flex items-center gap-1">
            <Phone className="w-3 h-3" />
            <span className="hidden sm:inline">1-800-555-0199</span>
          </a>
          <a href="mailto:gov@occasioncrafters.com" className="hover:text-white flex items-center gap-1">
            <Mail className="w-3 h-3" />
            <span className="hidden sm:inline">gov@occasioncrafters.com</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-slate-900 rounded-sm flex items-center justify-center">
            <span className="text-white font-serif text-2xl font-bold">OC</span>
          </div>
          <div className="leading-tight">
            <h1 className="text-slate-900 font-bold text-lg tracking-tight">OCCASION CRAFTERS</h1>
            <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">Government Procurement Solutions</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <a href="#home" className="hover:text-slate-900 hover:border-b-2 border-red-600 py-1 transition-colors">Home</a>
          <a href="#catalog" className="hover:text-slate-900 hover:border-b-2 border-transparent hover:border-red-600 py-1 transition-colors">Office Supplies & Furniture</a>
          <a href="#services" className="hover:text-slate-900 hover:border-b-2 border-transparent hover:border-red-600 py-1 transition-colors">Capabilities</a>
          <a href="#about" className="hover:text-slate-900 hover:border-b-2 border-transparent hover:border-red-600 py-1 transition-colors">About Us</a>
        </nav>

        {/* Search & Action */}
        <div className="hidden md:flex items-center gap-3">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input 
                    type="search" 
                    placeholder="Search by NSN or Keyword..." 
                    className="pl-9 w-64 h-9 bg-slate-50 border-slate-200 focus-visible:ring-slate-900 rounded-sm text-sm"
                />
            </div>
            <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 hover:bg-slate-50 rounded-sm gap-2">
                <User className="h-4 w-4" />
                Agency Login
            </Button>
            <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white rounded-sm">
                Request Quote
            </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4 text-sm font-medium">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#catalog" onClick={() => setIsMenuOpen(false)}>Office Supplies & Furniture</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Capabilities</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
              <div className="h-px bg-slate-100 my-2" />
              <Button variant="outline" className="w-full justify-start gap-2">
                <User className="h-4 w-4" /> Agency Login
              </Button>
              <Button className="w-full bg-red-700 text-white">
                Request Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
