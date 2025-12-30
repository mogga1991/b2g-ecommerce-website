import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 text-sm font-sans">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-white font-serif text-xl font-bold">OC</span>
              <h3 className="text-white font-bold tracking-tight">OCCASION CRAFTERS</h3>
            </div>
            <p className="mb-4 text-slate-400">
              Trusted partner for federal agencies, providing mission-critical supplies and ceremonial equipment with speed and compliance.
            </p>
            <div className="flex gap-2">
                <img src="https://via.placeholder.com/40x40/334155/ffffff?text=SBA" alt="SBA" className="opacity-70 hover:opacity-100 transition-opacity" />
                <img src="https://via.placeholder.com/40x40/334155/ffffff?text=GSA" alt="GSA" className="opacity-70 hover:opacity-100 transition-opacity" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Contract Vehicles</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-red-500" /> GSA Schedule 47QSMA...</li>
              <li>NASA SEWP V</li>
              <li>DLA FedMall</li>
              <li>DOD E-Mall</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Capability Statement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Request a Quote</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Past Performance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>1200 Pennsylvania Ave NW</li>
              <li>Washington, DC 20460</li>
              <li className="pt-2"><a href="tel:18005550199" className="hover:text-white">1-800-555-0199</a></li>
              <li><a href="mailto:gov@occasioncrafters.com" className="hover:text-white">gov@occasioncrafters.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Occasion Crafters, LLC. All Rights Reserved.</p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
                <Lock className="w-3 h-3" />
                <span>Secure 256-bit SSL Encrypted Connection</span>
            </div>
        </div>
      </div>
    </footer>
  );
};
