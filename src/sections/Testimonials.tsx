import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: '1',
    name: 'John Davidson',
    role: 'Crypto Investor',
    avatar: '/avatar-1.jpg',
    content: 'InvestHub transformed my portfolio. The returns have been exceptional, and the platform is incredibly easy to use. I have been investing for 2 years now and have seen consistent growth.',
    rating: 5,
    category: 'Crypto Mining'
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    role: 'Real Estate Investor',
    avatar: '/avatar-2.jpg',
    content: 'Professional team, transparent process, amazing results. The real estate investments have exceeded my expectations. Highly recommend for anyone looking to diversify.',
    rating: 5,
    category: 'Real Estate'
  },
  {
    id: '3',
    name: 'Michael Roberts',
    role: 'NFT Collector',
    avatar: '/avatar-3.jpg',
    content: 'Best investment platform I have ever used. The NFT curation is top-notch, and the returns speak for themselves. The support team is always helpful and responsive.',
    rating: 5,
    category: 'NFT'
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.testimonials-title',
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

      // Carousel animation
      gsap.fromTo(
        '.testimonial-carousel',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.testimonial-carousel',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#151515]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(255,159,13,0.3) 0%, transparent 70%)'
        }}
      />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(255,207,131,0.2) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="testimonials-title text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6">
            What Our <span className="gold-text">Investors</span> Say
          </h2>
          <p className="text-[#959595]">
            Don't just take our word for it. Here's what our successful investors have to say.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="testimonial-carousel max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Card */}
            <div className="relative bg-[#1a1a1a] border border-[#3D3D3D] rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 w-16 h-16 rounded-2xl bg-[#FF9F0D]/10 flex items-center justify-center">
                <Quote className="w-8 h-8 text-[#FF9F0D]" />
              </div>

              {/* Content */}
              <div className="relative">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={`transition-all duration-500 ${
                      index === currentIndex 
                        ? 'opacity-100 translate-x-0' 
                        : 'opacity-0 absolute inset-0 translate-x-10'
                    }`}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#FF9F0D] text-[#FF9F0D]" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#FF9F0D]"
                      />
                      <div>
                        <p className="text-white font-semibold">{testimonial.name}</p>
                        <p className="text-[#959595] text-sm">{testimonial.role}</p>
                      </div>
                      <div className="ml-auto">
                        <span className="px-3 py-1 rounded-full bg-[#FF9F0D]/10 text-[#FF9F0D] text-xs font-medium">
                          {testimonial.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shine Effect */}
              <div 
                className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-1000 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)'
                }}
              />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-[#FF9F0D] w-8' 
                        : 'bg-[#3D3D3D] hover:bg-[#FF9F0D]/50'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border-[#3D3D3D] bg-[#1a1a1a] text-white hover:bg-[#FF9F0D] hover:text-[#151515] hover:border-[#FF9F0D] transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border-[#3D3D3D] bg-[#1a1a1a] text-white hover:bg-[#FF9F0D] hover:text-[#151515] hover:border-[#FF9F0D] transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
