import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useInvestmentStore } from '@/store';
import { toast } from 'sonner';

const categoryData: Record<string, {
  name: string;
  description: string;
  longDescription: string;
  image: string;
  stats: { label: string; value: string }[];
  benefits: string[];
  howItWorks: string[];
}> = {
  'crypto-mining': {
    name: 'Crypto Mining',
    description: 'State-of-the-art cryptocurrency mining operations',
    longDescription: 'Our crypto mining facilities utilize the latest ASIC and GPU mining technology, strategically located in regions with low electricity costs and favorable regulations. We handle all the technical aspects, maintenance, and optimization, allowing you to earn passive income from cryptocurrency mining without the hassle of managing hardware.',
    image: '/category-crypto.jpg',
    stats: [
      { label: 'Total Hashrate', value: '500+ PH/s' },
      { label: 'Active Miners', value: '10,000+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Countries', value: '5' }
    ],
    benefits: [
      'Daily payouts in cryptocurrency or USD',
      'No technical knowledge required',
      'Professional maintenance and optimization',
      'Insurance coverage for all equipment',
      'Real-time monitoring dashboard',
      'Instant withdrawal options'
    ],
    howItWorks: [
      'Choose your mining plan based on investment amount',
      'Your funds are allocated to mining hardware',
      'Our facilities mine cryptocurrencies 24/7',
      'Earn daily returns based on mining output',
      'Withdraw earnings or reinvest automatically'
    ]
  },
  'real-estate': {
    name: 'Real Estate',
    description: 'Premium real estate investments in high-growth markets',
    longDescription: 'Invest in carefully selected commercial and residential properties across high-growth markets. Our real estate team identifies properties with strong appreciation potential and rental income, providing you with stable returns and long-term wealth building opportunities.',
    image: '/category-real-estate.jpg',
    stats: [
      { label: 'Properties', value: '45+' },
      { label: 'Total Value', value: '$120M' },
      { label: 'Occupancy Rate', value: '94%' },
      { label: 'Markets', value: '12' }
    ],
    benefits: [
      'Monthly dividend payments',
      'Property appreciation over time',
      'Tax advantages for real estate investors',
      'Diversified property portfolio',
      'Professional property management',
      'Transparent reporting and updates'
    ],
    howItWorks: [
      'Select a real estate investment plan',
      'Funds are pooled with other investors',
      'Properties are acquired and managed',
      'Receive monthly rental income dividends',
      'Benefit from property value appreciation'
    ]
  },
  'nft': {
    name: 'NFT',
    description: 'Curated NFT collections and digital asset investments',
    longDescription: 'Our NFT investment team identifies high-potential digital art, collectibles, and utility-based NFTs. We leverage market analysis, artist reputation, and community engagement to curate a portfolio of NFTs with strong growth potential.',
    image: '/category-nft.jpg',
    stats: [
      { label: 'Collections', value: '25+' },
      { label: 'Total Value', value: '$5M' },
      { label: 'Avg ROI', value: '180%' },
      { label: 'Partners', value: '15' }
    ],
    benefits: [
      'Expert curation and market analysis',
      'Early access to exclusive drops',
      'Diversified NFT portfolio',
      'Regular market reports and insights',
      'Secure storage and custody',
      'Liquidity options through partnerships'
    ],
    howItWorks: [
      'Join our NFT investment pool',
      'Experts research and acquire NFTs',
      'Portfolio is managed and monitored',
      'Sell at optimal market conditions',
      'Profits distributed to investors'
    ]
  },
  'oil-gas': {
    name: 'Oil & Gas',
    description: 'Strategic investments in energy sector',
    longDescription: 'Partner with established operators in proven oil and gas producing regions. Our energy investments provide stable returns through production sharing agreements and hedged positions against market volatility.',
    image: '/category-oil-gas.jpg',
    stats: [
      { label: 'Wells', value: '120+' },
      { label: 'Barrels/Day', value: '5,000' },
      { label: 'Reserves', value: '2M+' },
      { label: 'Partners', value: '8' }
    ],
    benefits: [
      'Quarterly payout structure',
      'Hedged against price volatility',
      'Experienced operator partnerships',
      'Environmental compliance focus',
      'Detailed production reports',
      'Tax benefits for energy investors'
    ],
    howItWorks: [
      'Invest in oil and gas production',
      'Funds allocated to drilling operations',
      'Production begins and oil/gas is sold',
      'Receive quarterly profit distributions',
      'Benefit from long-term production'
    ]
  },
  'agriculture': {
    name: 'Agriculture',
    description: 'Sustainable farming and agricultural technology',
    longDescription: 'Invest in sustainable farming operations and agricultural technology. From crop production to precision farming, our agriculture investments support food security while generating consistent returns for investors.',
    image: '/category-agriculture.jpg',
    stats: [
      { label: 'Acres', value: '5,000+' },
      { label: 'Crops', value: '12' },
      { label: 'Yield Increase', value: '25%' },
      { label: 'Farms', value: '15' }
    ],
    benefits: [
      'Seasonal return payments',
      'Sustainable farming practices',
      'Technology-driven efficiency',
      'Crop insurance protection',
      'Food security contribution',
      'Diversified crop portfolio'
    ],
    howItWorks: [
      'Choose agriculture investment plan',
      'Funds support farming operations',
      'Crops are planted and harvested',
      'Returns distributed after harvest',
      'Reinvest or withdraw earnings'
    ]
  }
};

export default function CategoryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { plans, categories } = useInvestmentStore();
  
  const category = categoryData[slug || ''];
  const categoryInfo = categories.find(c => c.slug === slug);
  const categoryPlans = plans.filter(p => p.categoryId === categoryInfo?.id);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#151515] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-white mb-4">Category Not Found</h1>
          <Link to="/investments">
            <Button className="btn-primary">View All Categories</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#151515]">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="section-padding mb-16">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#151515] via-[#151515]/90 to-[#151515]/50" />
            </div>
            
            <div className="relative z-10 py-20 px-8 md:px-16">
              <Link 
                to="/investments"
                className="text-[#FF9F0D] text-sm mb-4 inline-block hover:underline"
              >
                ← Back to Categories
              </Link>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-6">
                {category.name}
              </h1>
              <p className="text-xl text-[#DCDCDC] max-w-2xl mb-8">
                {category.description}
              </p>
              <Link to="#plans">
                <Button className="btn-primary">
                  View Plans
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section-padding mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {category.stats.map((stat, index) => (
              <Card key={index} className="bg-[#1a1a1a] border-[#3D3D3D]">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-[#FF9F0D] mb-1">{stat.value}</p>
                  <p className="text-[#959595] text-sm">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Content Tabs */}
        <section className="section-padding mb-16">
          <Tabs defaultValue="about" className="space-y-8">
            <TabsList className="bg-[#1a1a1a] border border-[#3D3D3D]">
              <TabsTrigger value="about" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
                About
              </TabsTrigger>
              <TabsTrigger value="plans" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
                Investment Plans
              </TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-2xl font-semibold text-white mb-4">About {category.name}</h2>
                <p className="text-[#DCDCDC] leading-relaxed text-lg">
                  {category.longDescription}
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-semibold text-white mb-6">Benefits</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {category.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#3D3D3D]">
                      <div className="w-6 h-6 rounded-full bg-[#22C55E]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#22C55E]" />
                      </div>
                      <span className="text-[#DCDCDC]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How It Works */}
              <div>
                <h2 className="text-2xl font-semibold text-white mb-6">How It Works</h2>
                <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {category.howItWorks.map((step, index) => (
                    <div key={index} className="relative">
                      <div className="bg-[#1a1a1a] border border-[#3D3D3D] rounded-xl p-6 h-full">
                        <div className="w-10 h-10 rounded-lg bg-[#FF9F0D]/20 flex items-center justify-center mb-4">
                          <span className="text-[#FF9F0D] font-bold">{index + 1}</span>
                        </div>
                        <p className="text-[#DCDCDC] text-sm">{step}</p>
                      </div>
                      {index < category.howItWorks.length - 1 && (
                        <ArrowRight className="absolute top-1/2 -right-2 w-4 h-4 text-[#3D3D3D] hidden lg:block" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="plans" id="plans">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryPlans.map((plan) => (
                  <Card key={plan.id} className="bg-[#1a1a1a] border-[#3D3D3D]">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                      <p className="text-[#959595] text-sm mb-4">{plan.description}</p>
                      
                      <div className="text-3xl font-bold text-[#FF9F0D] mb-4">
                        {plan.returnRate}%
                        <span className="text-sm text-[#959595] font-normal"> returns</span>
                      </div>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-[#959595]">Min Amount</span>
                          <span className="text-white">${plan.minAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-[#959595]">Duration</span>
                          <span className="text-white">{plan.duration} {plan.durationUnit}</span>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={() => toast.success(`Selected ${plan.name}`)}
                        className="w-full btn-primary"
                      >
                        Invest Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
    </div>
  );
}
