import React from 'react';
import { Button } from '../ui/button';
import { ChevronRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <div className="relative w-full h-[600px] bg-slate-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1640200330428-9fe2ab926de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZWRlcmFsJTIwZ292ZXJubWVudCUyMG9mZmljZSUyMHByb2Zlc3Npb25hbCUyMG1lZXRpbmd8ZW58MXx8fHwxNzY3MTI0NjQzfDA&ixlib=rb-4.1.0&q=80&w=1080)' 
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 h-full flex flex-col justify-center">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-700/20 border border-red-700/50 rounded-full text-red-200 text-xs font-semibold tracking-wide uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            Active GSA Schedule Holder
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Mission-Critical Supplies for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              Federal Agencies
            </span>
          </h1>
          
          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
            Streamlined procurement for ceremonial, office, and morale support needs. 
            We specialize in rapid fulfillment, FAR compliance, and custom solutions for government events.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-red-700 hover:bg-red-800 text-white rounded-sm font-semibold text-base px-8 h-12">
              Browse Catalog
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-slate-400 text-slate-100 hover:bg-white/10 hover:text-white hover:border-white rounded-sm font-semibold text-base px-8 h-12 bg-[rgb(0,0,0)]">
              <FileText className="mr-2 h-4 w-4" />
              View Capability Statement
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Strip */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-red-700 via-blue-800 to-slate-900" />
    </div>
  );
};
