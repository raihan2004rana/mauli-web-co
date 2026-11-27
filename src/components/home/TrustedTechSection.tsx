import React from 'react';
import { Layers, Code2, Globe, Cpu, Database, Palette, Shield, Rocket } from 'lucide-react';

export const TrustedTechSection = () => {
  const platformsAndTech = [
    { name: 'Custom Next.js', category: 'Application Architecture', icon: Code2 },
    { name: 'Wix Studio', category: 'Visual Web Builder', icon: Layers },
    { name: 'Squarespace', category: 'Editorial & Design', icon: Palette },
    { name: 'TypeScript', category: 'Enterprise Code', icon: Cpu },
    { name: 'MongoDB', category: 'Cloud Database', icon: Database },
    { name: 'Tailwind CSS', category: 'Design System', icon: Rocket },
    { name: 'Velo by Wix', category: 'Full-Stack Logic', icon: Shield },
    { name: 'International CDN', category: 'Global Delivery', icon: Globe },
  ];

  return (
    <section className="py-14 bg-white border-b border-surfaceBorder/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs uppercase tracking-widest font-bold text-royal font-sans">
            Platform Capabilities & Technologies
          </p>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            We partner with industry-standard web ecosystems to deliver the right foundation for your business.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {platformsAndTech.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-lightBg border border-slate-100 hover:border-royal/30 hover:bg-royal/5 transition-all group text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy group-hover:text-royal transition-colors mb-2">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-navy font-heading">{item.name}</span>
                <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{item.category}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
