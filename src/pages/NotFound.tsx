import { Link } from 'react-router-dom';
import { TrendingUp, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#151515] flex items-center justify-center">
      <div className="text-center px-6">
        {/* Logo */}
        <Link to="/" className="inline-flex items-center gap-2 mb-12">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
            <TrendingUp className="w-7 h-7 text-[#151515]" />
          </div>
          <span className="text-2xl font-semibold text-white">
            Invest<span className="text-[#FF9F0D]">Hub</span>
          </span>
        </Link>

        {/* 404 */}
        <div className="mb-8">
          <h1 className="text-8xl sm:text-9xl font-bold gold-text mb-4">404</h1>
          <h2 className="text-2xl sm:text-3xl text-white mb-4">Page Not Found</h2>
          <p className="text-[#959595] max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/">
            <Button className="btn-primary">
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button className="btn-secondary">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </Button>
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center gap-8">
          <div className="w-2 h-2 rounded-full bg-[#FF9F0D] animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" style={{ animationDelay: '0.4s' }} />
          <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" style={{ animationDelay: '0.6s' }} />
        </div>
      </div>
    </div>
  );
}
