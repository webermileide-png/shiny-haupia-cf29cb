import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: '1',
    title: 'AI-Powered Investment Strategies Transform Market in 2025',
    excerpt: 'Explore how artificial intelligence is revolutionizing portfolio management and automated trading strategies for modern investors.',
    image: '/category-crypto.jpg',
    author: 'James Anderson',
    authorAvatar: '/avatar-1.jpg',
    category: 'Technology',
    date: 'Mar 15, 2025',
    readTime: 6,
    featured: true
  },
  {
    id: '2',
    title: 'Renewable Energy Stocks Surge Amid Global Transition',
    excerpt: 'Discover the green energy investment boom: key sectors, emerging opportunities, and companies leading the sustainable future.',
    image: '/blog-real-estate.jpg',
    author: 'Sarah Mitchell',
    authorAvatar: '/avatar-2.jpg',
    category: 'Sustainability',
    date: 'Mar 12, 2025',
    readTime: 7,
    featured: false
  },
  {
    id: '3',
    title: 'Bitcoin & Ethereum Rally: What Institutional Investors See',
    excerpt: 'Major institutional adoption reshapes crypto landscape. Learn why major funds are increasing their digital asset allocations.',
    image: '/category-nft.jpg',
    author: 'Michael Roberts',
    authorAvatar: '/avatar-3.jpg',
    category: 'Crypto',
    date: 'Mar 10, 2025',
    readTime: 5,
    featured: false
  },
  {
    id: '4',
    title: 'Real Estate Recovery: Post-Rate Adjustment Market Outlook',
    excerpt: 'Interest rates stabilize and real estate market rebounds. Find the best regions and property types for investor returns.',
    image: '/blog-stock.jpg',
    author: 'Emily Chen',
    authorAvatar: '/avatar-2.jpg',
    category: 'Real Estate',
    date: 'Mar 8, 2025',
    readTime: 8,
    featured: false
  },
  {
    id: '5',
    title: 'Portfolio Diversification: Beyond Traditional Stocks',
    excerpt: 'Modern investing requires multi-asset strategies. Explore alternatives, commodities, and emerging opportunities.',
    image: '/category-crypto.jpg',
    author: 'David Park',
    authorAvatar: '/avatar-1.jpg',
    category: 'Strategy',
    date: 'Mar 5, 2025',
    readTime: 7,
    featured: false
  }
];

export default function Blog() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.blog-title',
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

      // Featured post animation
      gsap.fromTo(
        '.featured-post',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.featured-post',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Other posts animation
      gsap.fromTo(
        '.blog-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.blog-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredPost = blogPosts.find(post => post.featured);
  const otherPosts = blogPosts.filter(post => !post.featured);

  return (
    <section ref={sectionRef} id="blog" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#151515]" />

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <div className="blog-title flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              Latest News
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white">
              News & <span className="gold-text">Insights</span>
            </h2>
          </div>
          <Link 
            to="#"
            className="inline-flex items-center gap-2 text-[#FF9F0D] hover:text-[#FFCF83] transition-colors group"
          >
            View All Articles
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="space-y-8">
          {/* Featured Post - Full Width */}
          {featuredPost && (
            <div className="featured-post group">
              <Link to="#" className="block">
                <div className="relative rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#3D3D3D] hover:border-[#FF9F0D]/50 transition-all duration-500">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative h-64 lg:h-80 overflow-hidden">
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a1a1a] lg:bg-gradient-to-b lg:from-transparent lg:to-[#1a1a1a]" />
                    </div>

                    {/* Content */}
                    <div className="p-6 lg:p-10 flex flex-col justify-center">
                      {/* Category Badge */}
                      <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-[#FF9F0D]/10 border border-[#FF9F0D]/30 text-[#FF9F0D] text-xs font-semibold">
                          Featured
                        </span>
                        <span className="text-xs text-[#959595]">{featuredPost.category}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4 group-hover:text-[#FF9F0D] transition-colors">
                        {featuredPost.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-[#959595] mb-6 line-clamp-3">
                        {featuredPost.excerpt}
                      </p>

                      {/* Meta */}
                      <div className="flex items-center gap-6 mb-6 text-sm text-[#959595] flex-wrap">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {featuredPost.date}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {featuredPost.readTime} min read
                        </span>
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-3">
                        <img
                          src={featuredPost.authorAvatar}
                          alt={featuredPost.author}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-white text-sm font-medium">{featuredPost.author}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Other Posts Grid */}
          <div className="blog-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPosts.map((post) => (
              <Link key={post.id} to="#" className="blog-card block group h-full">
                <div className="h-full flex flex-col rounded-xl bg-[#1a1a1a] border border-[#3D3D3D] hover:border-[#FF9F0D]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9F0D]/10 overflow-hidden">
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 rounded-full bg-[#FF9F0D]/10 border border-[#FF9F0D]/30 text-[#FF9F0D] text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 flex flex-col">
                    {/* Meta */}
                    <div className="flex items-center gap-3 mb-3 text-xs text-[#959595]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime} min
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-white font-semibold mb-2 group-hover:text-[#FF9F0D] transition-colors line-clamp-2 flex-grow">
                      {post.title}
                    </h4>

                    {/* Excerpt */}
                    <p className="text-[#959595] text-sm line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>

                    {/* Footer with Author and Arrow */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#3D3D3D]">
                      <div className="flex items-center gap-2">
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-white text-xs font-medium">{post.author}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FF9F0D] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
