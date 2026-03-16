import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      const tl = gsap.timeline({ delay: 0.8 });

      // Pre-title animation
      tl.fromTo(
        '.hero-pretitle',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }
      );

      // Headline animation - word by word
      tl.fromTo(
        '.hero-headline span',
        { y: 50, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        { 
          y: 0, 
          opacity: 1, 
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.8, 
          ease: 'expo.out',
          stagger: 0.15
        },
        '-=0.3'
      );

      // Description animation
      tl.fromTo(
        '.hero-description',
        { y: 30, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out' },
        '-=0.4'
      );

      // Buttons animation
      tl.fromTo(
        '.hero-buttons',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' },
        '-=0.3'
      );

      // Image animation
      tl.fromTo(
        imageRef.current,
        { rotateY: -30, opacity: 0, scale: 0.9 },
        { rotateY: 0, opacity: 1, scale: 1, duration: 1, ease: 'expo.out' },
        '-=0.8'
      );

      // Gold shape animation
      tl.fromTo(
        '.gold-shape',
        { scale: 0, rotate: -45 },
        { scale: 1, rotate: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' },
        '-=1'
      );

      // Stats cards animation
      tl.fromTo(
        '.stat-card',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.15 },
        '-=0.5'
      );

      // Floating animation for stats
      gsap.to('.stat-card', {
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

      // Gold shape morphing
      gsap.to('.gold-shape', {
        borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
      if (statsRef.current) {
        statsRef.current.style.transform = `translateY(${scrollY * 0.1}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ perspective: '1200px' }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#151515] via-[#1a1a1a] to-[#151515]" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div 
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,159,13,0.3) 0%, transparent 70%)',
            animation: 'float 8s ease-in-out infinite'
          }}
        />
        <div 
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,207,131,0.2) 0%, transparent 70%)',
            animation: 'float 10s ease-in-out infinite reverse'
          }}
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,159,13,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,159,13,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 w-full section-padding py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div ref={contentRef} className="max-w-2xl">
            {/* Pre-title */}
            <div className="hero-pretitle inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9F0D]/10 border border-[#FF9F0D]/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FF9F0D] animate-pulse" />
              <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase">
                Investment Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-headline text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal text-white leading-tight mb-6">
              <span className="inline-block">Smart</span>{' '}
              <span className="inline-block">Investments</span>{' '}
              <span className="inline-block">for a</span>{' '}
              <span className="inline-block gold-text">Brighter</span>{' '}
              <span className="inline-block gold-text">Tomorrow</span>
            </h1>

            {/* Description */}
            <p className="hero-description text-lg text-[#DCDCDC] leading-relaxed mb-8 max-w-xl">
              Discover diverse investment opportunities across crypto mining, real estate, 
              NFTs, agriculture, and oil & gas. Your trusted partner in wealth creation.
            </p>

            {/* Buttons */}
            <div className="hero-buttons flex flex-wrap gap-4">
              <Link to="/register">
                <Button className="btn-primary text-base px-8 py-6 group">
                  Start Investing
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
            <div className="hero-buttons flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2 text-[#959595]">
                <Shield className="w-5 h-5 text-[#FF9F0D]" />
                <span className="text-sm">Secure Platform</span>
              </div>
              <div className="flex items-center gap-2 text-[#959595]">
                <Users className="w-5 h-5 text-[#FF9F0D]" />
                <span className="text-sm">10K+ Investors</span>
              </div>
              <div className="flex items-center gap-2 text-[#959595]">
                <TrendingUp className="w-5 h-5 text-[#FF9F0D]" />
                <span className="text-sm">High Returns</span>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Gold Shape Background */}
            <div 
              className="gold-shape absolute w-[80%] h-[80%] bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] opacity-80"
              style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
            />
            
            {/* Main Image */}
            <div 
              ref={imageRef}
              className="relative z-10 w-full max-w-lg"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src="/hero-main.jpg"
                alt="Investment professionals"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              
              {/* Floating Stats Cards */}
              <div ref={statsRef} className="absolute -bottom-6 -left-6 right-6 flex justify-between">
                <div className="stat-card bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FF9F0D]/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-[#FF9F0D]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">25%</p>
                      <p className="text-xs text-[#959595]">Max Returns</p>
                    </div>
                  </div>
                </div>
                
                <div className="stat-card bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#22C55E]/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-[#22C55E]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">100%</p>
                      <p className="text-xs text-[#959595]">Secure</p>
                    </div>
                  </div>
                </div>
                
                <div className="stat-card bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-4 shadow-xl hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">10K+</p>
                      <p className="text-xs text-[#959595]">Investors</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#959595] text-xs">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-[#3D3D3D] flex justify-center pt-2">
          <div 
            className="w-1.5 h-3 rounded-full bg-[#FF9F0D]"
            style={{
              animation: 'bounce 2s infinite'
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(10px);
          }
          60% {
            transform: translateY(5px);
          }
        }
      `}</style>
    </section>
  );
}
