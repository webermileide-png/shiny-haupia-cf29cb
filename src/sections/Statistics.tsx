import { useEffect, useRef, useState } from 'react';
import { Users, DollarSign, Briefcase, ThumbsUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: '+',
    label: 'Active Investors',
    color: '#FF9F0D'
  },
  {
    icon: DollarSign,
    value: 500,
    suffix: 'M+',
    prefix: '$',
    label: 'Total Invested',
    color: '#22C55E'
  },
  {
    icon: Briefcase,
    value: 50,
    suffix: '+',
    label: 'Investment Projects',
    color: '#3B82F6'
  },
  {
    icon: ThumbsUp,
    value: 99,
    suffix: '%',
    label: 'Client Satisfaction',
    color: '#8B5CF6'
  }
];

function AnimatedCounter({ 
  value, 
  prefix = '', 
  suffix = '', 
  trigger 
}: { 
  value: number; 
  prefix?: string; 
  suffix: string; 
  trigger: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, trigger]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(0) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <span>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  );
}

export default function Statistics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggerAnimation, setTriggerAnimation] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade in
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            onEnter: () => setTriggerAnimation(true)
          }
        }
      );

      // Stats cards animation
      gsap.fromTo(
        '.stat-card-main',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#151515] to-[#0a0a0a]" />
      
      {/* Animated Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/2 left-0 w-full h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,159,13,0.3), transparent)',
            animation: 'shimmer 4s linear infinite'
          }}
        />
      </div>

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6">
            Trusted by <span className="gold-text">Thousands</span>
          </h2>
          <p className="text-[#959595]">
            Our numbers speak for themselves. Join the growing community of successful investors.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card-main relative group"
            >
              <div className="relative bg-[#1a1a1a] border border-[#3D3D3D] rounded-2xl p-8 text-center hover:border-[#FF9F0D]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl overflow-hidden">
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at center, ${stat.color}10 0%, transparent 70%)`
                  }}
                />

                {/* Icon */}
                <div 
                  className="relative w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
                </div>

                {/* Value */}
                <div 
                  className="relative text-4xl sm:text-5xl font-bold mb-2"
                  style={{ 
                    color: stat.color,
                    textShadow: `0 0 30px ${stat.color}40`
                  }}
                >
                  <AnimatedCounter 
                    value={stat.value} 
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    trigger={triggerAnimation}
                  />
                </div>

                {/* Label */}
                <p className="relative text-[#959595] text-sm">
                  {stat.label}
                </p>

                {/* Bottom Line */}
                <div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-1/2 transition-all duration-500 rounded-full"
                  style={{ backgroundColor: stat.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
