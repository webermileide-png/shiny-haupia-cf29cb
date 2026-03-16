import { Link } from 'react-router-dom';
import { ArrowRight, Bitcoin, Building2, Image, Fuel, Wheat } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const categories = [
  {
    id: '1',
    name: 'Crypto Mining',
    slug: 'crypto-mining',
    description: 'State-of-the-art cryptocurrency mining operations with guaranteed returns. Our facilities use the latest ASIC miners and are located in regions with low electricity costs.',
    image: '/category-crypto.jpg',
    icon: Bitcoin,
    planCount: 5,
    minReturn: 12,
    maxReturn: 25,
    totalInvested: '$2.5M',
    activeInvestors: 1250,
    color: '#F7931A'
  },
  {
    id: '2',
    name: 'Real Estate',
    slug: 'real-estate',
    description: 'Premium real estate investments in high-growth markets worldwide. From commercial properties to residential developments, diversify with tangible assets.',
    image: '/category-real-estate.jpg',
    icon: Building2,
    planCount: 8,
    minReturn: 10,
    maxReturn: 18,
    totalInvested: '$5.8M',
    activeInvestors: 890,
    color: '#3B82F6'
  },
  {
    id: '3',
    name: 'NFT',
    slug: 'nft',
    description: 'Curated NFT collections and digital asset investment opportunities. Our experts identify high-potential projects in the evolving digital art market.',
    image: '/category-nft.jpg',
    icon: Image,
    planCount: 3,
    minReturn: 15,
    maxReturn: 35,
    totalInvested: '$850K',
    activeInvestors: 420,
    color: '#8B5CF6'
  },
  {
    id: '4',
    name: 'Oil & Gas',
    slug: 'oil-gas',
    description: 'Strategic investments in energy sector with stable returns. Partner with established operators in proven oil and gas producing regions.',
    image: '/category-oil-gas.jpg',
    icon: Fuel,
    planCount: 4,
    minReturn: 14,
    maxReturn: 22,
    totalInvested: '$3.2M',
    activeInvestors: 650,
    color: '#EF4444'
  },
  {
    id: '5',
    name: 'Agriculture',
    slug: 'agriculture',
    description: 'Sustainable farming and agricultural technology investments. From crop production to precision farming technology, invest in the future of food.',
    image: '/category-agriculture.jpg',
    icon: Wheat,
    planCount: 6,
    minReturn: 11,
    maxReturn: 19,
    totalInvested: '$1.9M',
    activeInvestors: 540,
    color: '#22C55E'
  }
];

export default function InvestmentCategories() {
  return (
    <div className="min-h-screen bg-[#151515]">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="section-padding mb-16">
          <div className="max-w-3xl">
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              Investment Options
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-6">
              Investment <span className="gold-text">Categories</span>
            </h1>
            <p className="text-lg text-[#DCDCDC]">
              Diversify your portfolio across high-performing sectors. Choose from our 
              carefully curated investment categories designed to maximize returns while 
              managing risk.
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="section-padding">
          <div className="grid lg:grid-cols-2 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/investments/${category.slug}`}
                className="group relative bg-[#1a1a1a] border border-[#3D3D3D] rounded-2xl overflow-hidden hover:border-[#FF9F0D]/50 transition-all duration-500"
              >
                <div className="grid md:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-64 md:h-full overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a1a1a] md:bg-gradient-to-r md:from-transparent md:to-[#1a1a1a]" />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Icon */}
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${category.color}15` }}
                    >
                      <category.icon 
                        className="w-7 h-7" 
                        style={{ color: category.color }}
                      />
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-semibold text-white mb-3 group-hover:text-[#FF9F0D] transition-colors">
                      {category.name}
                    </h2>

                    {/* Description */}
                    <p className="text-[#959595] mb-6 line-clamp-3">
                      {category.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-xs text-[#959595] mb-1">Total Invested</p>
                        <p className="text-white font-semibold">{category.totalInvested}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#959595] mb-1">Investors</p>
                        <p className="text-white font-semibold">{category.activeInvestors.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#959595] mb-1">Plans</p>
                        <p className="text-white font-semibold">{category.planCount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#959595] mb-1">Returns</p>
                        <p className="font-semibold" style={{ color: category.color }}>
                          {category.minReturn}-{category.maxReturn}%
                        </p>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-[#FF9F0D] group-hover:gap-3 transition-all">
                      <span className="font-medium">View Plans</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
