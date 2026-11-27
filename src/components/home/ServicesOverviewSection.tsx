import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Code2, Palette, Layout, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const ServicesOverviewSection = () => {
  const services = [
    {
      title: 'Custom Web Applications',
      platform: 'Custom' as const,
      tagline: 'Boundless scalability, custom logic, and extreme performance.',
      icon: Code2,
      features: [
        'Next.js 14 App Router & TypeScript architectures',
        'Custom databases, MongoDB & relational backends',
        'Bespoke SaaS user portals & authenticated dashboards',
        'Sub-second load times & 100/100 Core Web Vitals',
      ],
      idealFor: 'Tech companies, SaaS platforms & custom digital products',
      startingPrice: 'From $4,500 USD',
      link: '/services#custom',
    },
    {
      title: 'Wix Studio Websites',
      platform: 'Wix' as const,
      tagline: 'High-impact visual responsive designs with drag-and-drop autonomy.',
      icon: Palette,
      features: [
        'Wix Studio responsive grid & fluid proportional design',
        'Full e-commerce setup, product catalogs & checkout',
        'Appointment booking & recurring member subscriptions',
        'Custom Velo JavaScript interactions & database collections',
      ],
      idealFor: 'Growing businesses, retail brands & hospitality services',
      startingPrice: 'From $2,200 USD',
      link: '/services#wix',
    },
    {
      title: 'Squarespace Design & Build',
      platform: 'Squarespace' as const,
      tagline: 'Curated editorial minimalism, pristine typography & zero maintenance.',
      icon: Layout,
      features: [
        'Award-winning architectural & editorial layouts',
        'Fluid Engine responsive styling & bespoke CSS typography',
        'Zero-maintenance hosting with automatic security updates',
        'Full portfolio galleries, journals & newsletter integration',
      ],
      idealFor: 'Architects, designers, consultants & luxury boutique firms',
      startingPrice: 'From $1,800 USD',
      link: '/services#squarespace',
    },
    {
      title: 'Platform Strategy & Advisory',
      platform: 'Custom' as const,
      tagline: 'Objective, vendor-neutral roadmapping for your digital vision.',
      icon: Compass,
      features: [
        'Detailed Total Cost of Ownership (TCO) analysis',
        'Platform feature matrix mapped to your requirements',
        'Legacy site migration and content retention strategy',
        'Clear delivery timeline & scalable architecture blueprint',
      ],
      idealFor: 'Founders & directors deciding where to invest their budget',
      startingPrice: 'Included with Inquiries',
      link: '/services#advisory',
    },
  ];

  return (
    <section className="py-24 bg-lightBg border-b border-surfaceBorder/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/10 text-navy text-xs font-bold uppercase tracking-wider">
              <span>Tailored Solutions</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
              Our Core Website Development Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Whether you need deep engineering code or intuitive visual builder independence, we architect the exact solution your business requires.
            </p>
          </div>

          <Button href="/services" variant="outline" size="md" className="shrink-0 self-start md:self-auto">
            <span>Explore All Services</span>
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                hoverable
                padding="lg"
                className="flex flex-col justify-between border-slate-200/90 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-navy group-hover:bg-royal group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {service.platform !== 'Custom' || index !== 3 ? (
                      <Badge platform={service.platform} size="sm" />
                    ) : (
                      <Badge variant="navy" size="sm">Advisory</Badge>
                    )}
                  </div>

                  <h3 className="font-heading font-bold text-xl text-navy mb-2 group-hover:text-royal transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                    {service.tagline}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-royal shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-2">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-[11px] text-slate-400 uppercase font-semibold">Starting Point</span>
                    <span className="text-xs font-bold text-navy font-mono">{service.startingPrice}</span>
                  </div>
                  <Link
                    href={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-royal group-hover:text-royal-hover group-hover:underline"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
