import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bitcoin, Building2, Image, Fuel, Wheat } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    id: '1',
    name: 'Crypto Mining',
    slug: 'crypto-mining',
    description: 'State-of-the-art cryptocurrency mining operations',
    image: '/category-crypto.jpg',
    icon: Bitcoin,
    planCount: 5,
    minReturn: 12,
    maxReturn: 25,
    color: '#F7931A'
  },
  {
    id: '2',
    name: 'Real Estate',
    slug: 'real-estate',
    description: 'Premium properties in high-growth markets',
    image: '/category-real-estate.jpg',
    icon: Building2,
    planCount: 8,
    minReturn: 10,
    maxReturn: 18,
    color: '#3B82F6'
  },
  {
    id: '3',
    name: 'NFT',
    slug: 'nft',
    description: 'Curated digital asset collections',
    image: '/category-nft.jpg',
    icon: Image,
    planCount: 3,
    minReturn: 15,
    maxReturn: 35,
    color: '#8B5CF6'
  },
  {
    id: '4',
    name: 'Oil & Gas',
    slug: 'oil-gas',
    description: 'Strategic energy sector investments',
    image: '/category-oil-gas.jpg',
    icon: Fuel,
    planCount: 4,
    minReturn: 14,
    maxReturn: 22,
    color: '#EF4444'
  },
  {
    id: '5',
    name: 'Agriculture',
    slug: 'agriculture',
    description: 'Sustainable farming & agri-tech',
    image: '/category-agriculture.jpg',
    icon: Wheat,
    planCount: 6,
    minReturn: 11,
    maxReturn: 19,
    color: '#22C55E'
  }
];

export default function InvestmentCategories() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.categories-title',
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

      // Cards stagger animation
      gsap.fromTo(
        '.category-card',
        { y: 80, opacity: 0, rotateY: -15 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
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
      <div className="absolute inset-0 bg-[#151515]" />
      
      {/* Section Header */}
      <div className="relative z-10 section-padding mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="categories-title">
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              Investment Options
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white">
              Investment <span className="gold-text">Categories</span>
            </h2>
            <p className="text-[#959595] mt-4 max-w-xl">
              Diversify your portfolio across high-performing sectors. 
              Choose from our carefully curated investment categories.
            </p>
          </div>
          <Link 
            to="/investments"
            className="inline-flex items-center gap-2 text-[#FF9F0D] hover:text-[#FFCF83] transition-colors group"
          >
            View All Categories
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Cards Grid */}
      <div 
        ref={cardsRef}
        className="relative z-10 section-padding"
        style={{ perspective: '1000px' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/investments/${category.slug}`}
              className="category-card group relative"
              style={{ 
                transformStyle: 'preserve-3d',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="relative h-[400px] rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#3D3D3D] transition-all duration-500 group-hover:border-[#FF9F0D]/50 group-hover:-translate-y-3 group-hover:shadow-2xl">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <category.icon 
                      className="w-7 h-7" 
                      style={{ color: category.color }}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#FF9F0D] transition-colors">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-[#959595] text-sm mb-4 line-clamp-2">
                    {category.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#3D3D3D]/50">
                    <div>
                      <p className="text-xs text-[#959595]">Plans</p>
                      <p className="text-lg font-semibold text-white">{category.planCount}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#959595]">Returns</p>
                      <p className="text-lg font-semibold" style={{ color: category.color }}>
                        {category.minReturn}-{category.maxReturn}%
                      </p>
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#FF9F0D] flex items-center justify-center opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight className="w-5 h-5 text-[#151515]" />
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div 
                    className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
