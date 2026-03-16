import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    id: '1',
    name: 'Crypto Starter',
    category: 'Crypto Mining',
    minAmount: 500,
    returnRate: 12,
    duration: '30 days',
    riskLevel: 'low',
    features: ['Daily payouts', '24/7 monitoring', 'Instant withdrawal', 'Email support'],
    popular: false,
    color: '#F7931A'
  },
  {
    id: '2',
    name: 'Real Estate Premium',
    category: 'Real Estate',
    minAmount: 10000,
    returnRate: 15,
    duration: '12 months',
    riskLevel: 'low',
    features: ['Monthly dividends', 'Property appreciation', 'Tax benefits', 'Priority support'],
    popular: true,
    color: '#3B82F6'
  },
  {
    id: '3',
    name: 'NFT Collection',
    category: 'NFT',
    minAmount: 2500,
    returnRate: 25,
    duration: '90 days',
    riskLevel: 'high',
    features: ['Expert curation', 'Market analysis', 'Early access', 'VIP events'],
    popular: false,
    color: '#8B5CF6'
  },
  {
    id: '4',
    name: 'Oil & Energy Pro',
    category: 'Oil & Gas',
    minAmount: 5000,
    returnRate: 18,
    duration: '6 months',
    riskLevel: 'medium',
    features: ['Quarterly payouts', 'Hedged positions', 'Market insights', 'Dedicated manager'],
    popular: false,
    color: '#EF4444'
  }
];

export default function InvestmentPlans() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.plans-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards animation
      gsap.fromTo(
        '.plan-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.plans-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-[#22C55E]';
      case 'medium': return 'text-[#FF9F0D]';
      case 'high': return 'text-[#EF4444]';
      default: return 'text-[#959595]';
    }
  };

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0f0f0f]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#3D3D3D] to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#3D3D3D] to-transparent" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="plans-title text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
            Investment Plans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6">
            Featured <span className="gold-text">Investment</span> Plans
          </h2>
          <p className="text-[#959595]">
            Choose from our carefully curated investment opportunities designed 
            to maximize your returns while managing risk.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="plans-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`plan-card relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl group ${
                plan.popular 
                  ? 'bg-gradient-to-b from-[#FF9F0D]/20 to-[#1a1a1a] border-2 border-[#FF9F0D]' 
                  : 'bg-[#1a1a1a] border border-[#3D3D3D] hover:border-[#FF9F0D]/50'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF9F0D] text-[#151515] text-xs font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Popular
                  </div>
                </div>
              )}

              <div className="p-6">
                {/* Category Tag */}
                <div 
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
                  style={{ 
                    backgroundColor: `${plan.color}15`,
                    color: plan.color
                  }}
                >
                  {plan.category}
                </div>

                {/* Plan Name */}
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#FF9F0D] transition-colors">
                  {plan.name}
                </h3>

                {/* Return Rate */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold" style={{ color: plan.color }}>
                    {plan.returnRate}%
                  </span>
                  <span className="text-[#959595] text-sm">returns</span>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-6 pb-6 border-b border-[#3D3D3D]">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#959595]">Min. Investment</span>
                    <span className="text-white font-medium">
                      ${plan.minAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#959595]">Duration</span>
                    <span className="text-white font-medium">{plan.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#959595]">Risk Level</span>
                    <span className={`font-medium capitalize ${getRiskColor(plan.riskLevel)}`}>
                      {plan.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${plan.color}20` }}
                      >
                        <Check className="w-3 h-3" style={{ color: plan.color }} />
                      </div>
                      <span className="text-[#DCDCDC]">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link to={`/investments`}>
                  <Button 
                    className={`w-full group/btn ${
                      plan.popular 
                        ? 'btn-primary' 
                        : 'bg-[#3D3D3D] hover:bg-[#FF9F0D] text-white hover:text-[#151515]'
                    }`}
                  >
                    Invest Now
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/plans">
            <Button className="btn-secondary">
              View All Plans
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
