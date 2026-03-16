import { useEffect, useRef } from 'react';
import { Shield, Users, BarChart3, Headphones, Lock, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: 'Expert Management',
    description: 'Professional team with proven track record in diverse investment sectors.',
    color: '#FF9F0D'
  },
  {
    icon: Lock,
    title: 'Secure Platform',
    description: 'Bank-level security protocols to protect your investments and data.',
    color: '#22C55E'
  },
  {
    icon: BarChart3,
    title: 'Diverse Portfolio',
    description: 'Access to multiple investment sectors for optimal diversification.',
    color: '#3B82F6'
  },
  {
    icon: TrendingUp,
    title: 'Transparent Returns',
    description: 'Real-time tracking and reporting of all your investments.',
    color: '#8B5CF6'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer service team available around the clock.',
    color: '#EF4444'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Join thousands of successful investors in our growing community.',
    color: '#06B6D4'
  }
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        '.why-image',
        { scale: 1.2, opacity: 0, clipPath: 'circle(0%)' },
        {
          scale: 1,
          opacity: 1,
          clipPath: 'circle(100%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Floating elements animation
      gsap.fromTo(
        '.floating-element',
        { scale: 0, rotate: 180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.8,
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Content animation
      gsap.fromTo(
        '.why-content > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.why-content',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Features animation
      gsap.fromTo(
        '.feature-item',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Floating animation for elements
      gsap.to('.floating-element', {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.5,
          from: 'random'
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#151515]" />
      
      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main Image */}
              <div className="why-image relative rounded-2xl overflow-hidden">
                <img
                  src="/why-choose-us.jpg"
                  alt="Why choose us"
                  className="w-full h-[500px] object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#151515]/60 to-transparent" />
              </div>

              {/* Floating Elements */}
              <div 
                className="floating-element absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-[#FF9F0D] flex items-center justify-center shadow-xl"
              >
                <Shield className="w-10 h-10 text-[#151515]" />
              </div>
              
              <div 
                className="floating-element absolute top-1/4 -left-6 w-16 h-16 rounded-xl bg-[#22C55E] flex items-center justify-center shadow-xl"
              >
                <Lock className="w-8 h-8 text-white" />
              </div>
              
              <div 
                className="floating-element absolute bottom-1/4 -right-6 w-16 h-16 rounded-xl bg-[#3B82F6] flex items-center justify-center shadow-xl"
              >
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              
              <div 
                className="floating-element absolute -bottom-4 left-1/4 w-14 h-14 rounded-lg bg-[#8B5CF6] flex items-center justify-center shadow-xl"
              >
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="why-content order-1 lg:order-2">
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              Why Choose Us
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6">
              Why Invest <span className="gold-text">With Us</span>
            </h2>
            
            <p className="text-[#959595] leading-relaxed mb-10">
              The smart choice for serious investors. We combine cutting-edge technology 
              with expert financial management to deliver exceptional results.
            </p>

            {/* Features Grid */}
            <div className="features-grid grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="feature-item group flex gap-4 p-4 rounded-xl hover:bg-[#1a1a1a] transition-colors"
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.icon 
                      className="w-6 h-6 transition-colors" 
                      style={{ color: feature.color }}
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1 group-hover:text-[#FF9F0D] transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-[#959595] text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
