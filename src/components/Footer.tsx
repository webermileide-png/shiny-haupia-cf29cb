import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/#about' },
  { name: 'Investments', href: '/investments' },
  { name: 'Blog', href: '/#blog' },
  { name: 'Contact', href: '/#contact' },
];

const investmentLinks = [
  { name: 'Categories', href: '/investments' },
  { name: 'Plans', href: '/plans' },
  { name: 'Calculator', href: '/#calculator' },
  { name: 'FAQ', href: '/#faq' },
];

const supportLinks = [
  { name: 'Help Center', href: '/#' },
  { name: 'Terms of Service', href: '/#' },
  { name: 'Privacy Policy', href: '/#' },
  { name: 'Contact Us', href: '/#contact' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#3D3D3D]">
      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#151515]" />
              </div>
              <span className="text-xl font-semibold text-white">
                Invest<span className="text-[#FF9F0D]">Hub</span>
              </span>
            </Link>
            <p className="text-[#959595] text-sm leading-relaxed mb-6">
              Your trusted partner in building wealth through diverse investment opportunities across multiple sectors.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#959595] hover:bg-[#FF9F0D] hover:text-[#151515] transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-[#959595] hover:text-[#FF9F0D] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Investment Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Investment</h4>
            <ul className="space-y-3">
              {investmentLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-[#959595] hover:text-[#FF9F0D] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-[#959595] hover:text-[#FF9F0D] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-[#959595] text-sm mb-4">
              Subscribe to get the latest investment news and updates.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#959595]" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-[#1a1a1a] border-[#3D3D3D] text-white placeholder:text-[#959595] focus:border-[#FF9F0D] focus:ring-[#FF9F0D]"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full btn-primary"
                disabled={subscribed}
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-[#3D3D3D] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#FF9F0D]" />
            </div>
            <div>
              <p className="text-[#959595] text-xs">Email</p>
              <p className="text-white text-sm">support@investhub.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#FF9F0D]" />
            </div>
            <div>
              <p className="text-[#959595] text-xs">Phone</p>
              <p className="text-white text-sm">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#FF9F0D]" />
            </div>
            <div>
              <p className="text-[#959595] text-xs">Address</p>
              <p className="text-white text-sm">123 Finance St, New York, NY</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#3D3D3D]">
        <div className="section-padding py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#959595] text-sm text-center md:text-left">
              © {new Date().getFullYear()} InvestHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-[#959595] hover:text-[#FF9F0D] text-sm transition-colors">
                Terms
              </Link>
              <Link to="#" className="text-[#959595] hover:text-[#FF9F0D] text-sm transition-colors">
                Privacy
              </Link>
              <Link to="#" className="text-[#959595] hover:text-[#FF9F0D] text-sm transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
