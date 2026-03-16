import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background animation
      gsap.fromTo(
        '.cta-bg',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Content animation
      gsap.fromTo(
        '.cta-content > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.cta-content',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Button glow animation
      gsap.to('.cta-primary-btn', {
        boxShadow: '0 0 40px rgba(255, 159, 13, 0.5)',
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 overflow-hidden">
      {/* Animated Background */}
      <div className="cta-bg absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#151515] to-[#0a0a0a]" />
        
        {/* Animated Gradient Orbs */}
        <div 
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(255,159,13,0.4) 0%, transparent 70%)',
            animation: 'float 8s ease-in-out infinite'
          }}
        />
        <div 
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,207,131,0.3) 0%, transparent 70%)',
            animation: 'float 10s ease-in-out infinite reverse'
          }}
        />

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,159,13,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,159,13,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 section-padding">
        <div className="cta-content max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9F0D]/10 border border-[#FF9F0D]/20 mb-8">
            <Sparkles className="w-4 h-4 text-[#FF9F0D]" />
            <span className="text-[#FF9F0D] text-sm font-medium">
              Start Your Journey Today
            </span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal text-white mb-6 leading-tight">
            Ready to Start Your{' '}
            <span className="gold-text">Investment</span>{' '}
            Journey?
          </h2>

          {/* Description */}
          <p className="text-lg text-[#DCDCDC] mb-10 max-w-xl mx-auto">
            Join thousands of smart investors who trust InvestHub for their wealth creation. 
            Get started today and unlock your financial potential.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button className="cta-primary-btn btn-primary text-base px-8 py-6 group">
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/investments">
              <Button className="btn-secondary text-base px-8 py-6">
                Explore Plans
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-[#3D3D3D]/50">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">$0</p>
              <p className="text-sm text-[#959595]">Signup Fee</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">24/7</p>
              <p className="text-sm text-[#959595]">Support</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-sm text-[#959595]">Secure</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">Instant</p>
              <p className="text-sm text-[#959595]">Withdrawals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
