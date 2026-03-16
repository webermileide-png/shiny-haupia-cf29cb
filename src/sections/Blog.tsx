import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: '1',
    title: 'Top 5 Crypto Mining Trends for 2024',
    excerpt: 'Discover the latest trends shaping the cryptocurrency mining industry and how to capitalize on them.',
    image: '/category-crypto.jpg',
    author: 'Alex Thompson',
    authorAvatar: '/avatar-1.jpg',
    category: 'Crypto',
    date: 'Mar 10, 2024',
    readTime: 5,
    featured: true
  },
  {
    id: '2',
    title: 'Real Estate Investment Strategies',
    excerpt: 'Learn proven strategies for building wealth through real estate investments.',
    image: '/blog-real-estate.jpg',
    author: 'Sarah Mitchell',
    authorAvatar: '/avatar-2.jpg',
    category: 'Real Estate',
    date: 'Mar 8, 2024',
    readTime: 7,
    featured: false
  },
  {
    id: '3',
    title: 'Understanding NFT Market Dynamics',
    excerpt: 'A comprehensive guide to navigating the volatile but lucrative NFT marketplace.',
    image: '/category-nft.jpg',
    author: 'Michael Roberts',
    authorAvatar: '/avatar-3.jpg',
    category: 'NFT',
    date: 'Mar 5, 2024',
    readTime: 6,
    featured: false
  },
  {
    id: '4',
    title: 'Stock Market Analysis: Q1 2024',
    excerpt: 'Expert analysis of market trends and investment opportunities in the first quarter.',
    image: '/blog-stock.jpg',
    author: 'Emily Chen',
    authorAvatar: '/avatar-2.jpg',
    category: 'Stocks',
    date: 'Mar 1, 2024',
    readTime: 8,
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
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <div className="featured-post group">
              <Link to="#" className="block">
                <div className="relative h-full rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#3D3D3D] hover:border-[#FF9F0D]/50 transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-64 lg:h-80 overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[#FF9F0D] text-[#151515] text-xs font-semibold">
                        Featured
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-[#959595]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime} min read
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl lg:text-2xl font-semibold text-white mb-3 group-hover:text-[#FF9F0D] transition-colors">
                      {featuredPost.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-[#959595] mb-6 line-clamp-2">
                      {featuredPost.excerpt}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.authorAvatar}
                        alt={featuredPost.author}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-white text-sm font-medium">{featuredPost.author}</p>
                        <p className="text-[#959595] text-xs">{featuredPost.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Other Posts */}
          <div className="blog-grid space-y-6">
            {otherPosts.map((post) => (
              <Link key={post.id} to="#" className="blog-card block group">
                <div className="flex gap-4 p-4 rounded-xl bg-[#1a1a1a] border border-[#3D3D3D] hover:border-[#FF9F0D]/50 transition-all duration-300 hover:-translate-y-1">
                  {/* Thumbnail */}
                  <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* Meta */}
                    <div className="flex items-center gap-3 mb-2 text-xs text-[#959595]">
                      <span className="text-[#FF9F0D]">{post.category}</span>
                      <span>•</span>
                      <span>{post.readTime} min read</span>
                    </div>

                    {/* Title */}
                    <h4 className="text-white font-medium mb-1 group-hover:text-[#FF9F0D] transition-colors line-clamp-1">
                      {post.title}
                    </h4>

                    {/* Excerpt */}
                    <p className="text-[#959595] text-sm line-clamp-1">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5 text-[#FF9F0D]" />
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
