import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Clock, value: '10+', label: 'Years Experience', color: '#FF9F0D' },
  { icon: Users, value: '50K+', label: 'Active Investors', color: '#3B82F6' },
  { icon: TrendingUp, value: '$2B+', label: 'Assets Managed', color: '#22C55E' },
  { icon: Award, value: '99%', label: 'Satisfaction', color: '#8B5CF6' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Gold shape animation
      gsap.fromTo(
        '.about-gold-shape',
        { scale: 0, rotate: -45 },
        {
          scale: 1,
          rotate: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Content animation
      gsap.fromTo(
        '.about-content > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Stats animation
      gsap.fromTo(
        '.about-stat',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Floating animation for gold shape
      gsap.to('.about-gold-shape', {
        y: -20,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#151515]" />
      
      <div className="relative z-10 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <div className="relative">
            <div ref={imageRef} className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="/about-image.jpg"
                  alt="Our team"
                  className="w-full h-[500px] object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/50 to-transparent" />
              </div>

              {/* Gold Shape */}
              <div 
                className="about-gold-shape absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] rounded-3xl -z-10"
              />

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-5 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FF9F0D]/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-[#FF9F0D]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">#1</p>
                    <p className="text-sm text-[#959595]">Rated Platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="about-content">
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              About Us
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6">
              Your Trusted <span className="gold-text">Investment</span> Partner
            </h2>
            
            <p className="text-[#DCDCDC] text-lg leading-relaxed mb-6">
              With over a decade of experience in diverse investment sectors, we've helped 
              thousands of investors build sustainable wealth. Our expert team combines 
              market insights with innovative technology to deliver exceptional returns.
            </p>
            
            <p className="text-[#959595] leading-relaxed mb-8">
              We believe in transparency, security, and personalized service. Whether you're 
              a seasoned investor or just starting out, we provide the tools and expertise 
              to help you achieve your financial goals.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                'Expert portfolio management',
                'Bank-level security',
                '24/7 customer support',
                'Real-time tracking'
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF9F0D]/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#FF9F0D]" />
                  </div>
                  <span className="text-[#DCDCDC] text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link to="/investments">
              <Button className="btn-primary group">
                Learn More About Us
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="about-stats grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="about-stat bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-6 text-center hover:border-[#FF9F0D]/30 transition-colors"
            >
              <div 
                className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-[#959595] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
