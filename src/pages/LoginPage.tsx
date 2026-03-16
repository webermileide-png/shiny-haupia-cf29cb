import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, TrendingUp, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuthStore } from '@/store';
import { toast } from 'sonner';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#151515] flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0">
          <img
            src="/category-crypto.jpg"
            alt="Investment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151515] via-[#151515]/80 to-transparent" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#151515]" />
            </div>
            <span className="text-xl font-semibold text-white">
              Invest<span className="text-[#FF9F0D]">Hub</span>
            </span>
          </Link>
          
          <div>
            <h2 className="text-4xl font-normal text-white mb-4">
              Welcome Back to <span className="gold-text">InvestHub</span>
            </h2>
            <p className="text-[#DCDCDC] max-w-md">
              Continue your investment journey and track your portfolio growth.
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-[#1a1a1a]/80 backdrop-blur-sm rounded-xl p-4 border border-[#3D3D3D]">
              <p className="text-2xl font-bold text-[#FF9F0D]">10K+</p>
              <p className="text-sm text-[#959595]">Active Investors</p>
            </div>
            <div className="bg-[#1a1a1a]/80 backdrop-blur-sm rounded-xl p-4 border border-[#3D3D3D]">
              <p className="text-2xl font-bold text-[#22C55E]">$500M+</p>
              <p className="text-sm text-[#959595]">Total Invested</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#151515]" />
              </div>
              <span className="text-xl font-semibold text-white">
                Invest<span className="text-[#FF9F0D]">Hub</span>
              </span>
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-normal text-white mb-2">
              Sign In
            </h1>
            <p className="text-[#959595]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#FF9F0D] hover:text-[#FFCF83] transition-colors">
                Create one
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm text-[#DCDCDC]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#959595]" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-[#1a1a1a] border-[#3D3D3D] text-white placeholder:text-[#959595] focus:border-[#FF9F0D] focus:ring-[#FF9F0D] h-12"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm text-[#DCDCDC]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#959595]" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-[#1a1a1a] border-[#3D3D3D] text-white placeholder:text-[#959595] focus:border-[#FF9F0D] focus:ring-[#FF9F0D] h-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#959595] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className="border-[#3D3D3D] data-[state=checked]:bg-[#FF9F0D] data-[state=checked]:border-[#FF9F0D]"
                />
                <label htmlFor="remember" className="text-sm text-[#959595] cursor-pointer">
                  Remember me
                </label>
              </div>
              <Link to="#" className="text-sm text-[#FF9F0D] hover:text-[#FFCF83] transition-colors">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full btn-primary h-12 text-base"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#151515] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-[#1a1a1a] rounded-xl border border-[#3D3D3D]">
            <p className="text-sm text-[#959595] mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-sm">
              <p className="text-[#DCDCDC]">
                <span className="text-[#FF9F0D]">Admin:</span> admin@investhub.com / admin123
              </p>
              <p className="text-[#DCDCDC]">
                <span className="text-[#FF9F0D]">User:</span> Any email / Any password
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
