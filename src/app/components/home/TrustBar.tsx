import React from 'react';
import { Award, CircleCheck, Package, Truck } from 'lucide-react';

const TrustItem = ({ icon: Icon, title, sub }: { icon: any, title: string, sub: string }) => (
  <div className="flex items-center gap-4 p-4 border-r last:border-r-0 border-slate-100 min-w-[240px]">
    <div className="p-3 bg-slate-50 rounded-full">
      <Icon className="w-6 h-6 text-slate-700" />
    </div>
    <div>
      <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">{title}</h4>
      <p className="text-slate-500 text-xs">{sub}</p>
    </div>
  </div>
);

export const TrustBar = () => {
  return (
    <div className="w-full bg-white border-b border-slate-200 shadow-sm relative z-20">
      <div className="container mx-auto">
        <div className="flex flex-wrap md:flex-nowrap justify-between items-center overflow-x-auto no-scrollbar">
            <TrustItem icon={Award} title="GSA Schedule" sub="Contract #47QSMA20D08Q" />
            <TrustItem icon={CircleCheck} title="SBA Certified" sub="Small Business Certified" />
            <TrustItem icon={Package} title="TAA Compliant" sub="Trade Agreements Act" />
            <TrustItem icon={Truck} title="Fast Shipping" sub="CONUS & OCONUS Delivery" />
        </div>
      </div>
    </div>
  );
};
