import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, TrendingUp, Mail, Lock, User, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuthStore } from '@/store';
import { toast } from 'sonner';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { register } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!agreeTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await register(name, email, password);
      if (success) {
        toast.success('Account created successfully!');
        navigate('/dashboard');
      } else {
        toast.error('Registration failed');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const passwordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length >= 6) strength++;
    if (pass.length >= 10) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const strength = passwordStrength(password);
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  const strengthColors = ['#EF4444', '#FF9F0D', '#3B82F6', '#22C55E', '#10B981'];

  return (
    <div className="min-h-screen bg-[#151515] flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0">
          <img
            src="/category-real-estate.jpg"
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
              Start Your <span className="gold-text">Investment</span> Journey
            </h2>
            <p className="text-[#DCDCDC] max-w-md">
              Join thousands of investors building wealth through diverse investment opportunities.
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              'Access to 5+ investment categories',
              'Expert portfolio management',
              'Real-time tracking & reporting',
              '24/7 customer support'
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#FF9F0D]/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-[#FF9F0D]" />
                </div>
                <span className="text-[#DCDCDC] text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md py-8">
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
              Create Account
            </h1>
            <p className="text-[#959595]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#FF9F0D] hover:text-[#FFCF83] transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm text-[#DCDCDC]">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#959595]" />
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 bg-[#1a1a1a] border-[#3D3D3D] text-white placeholder:text-[#959595] focus:border-[#FF9F0D] focus:ring-[#FF9F0D] h-12"
                />
              </div>
            </div>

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
                  placeholder="Create a password"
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
              
              {/* Password Strength */}
              {password && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full transition-colors"
                        style={{
                          backgroundColor: i < strength ? strengthColors[strength - 1] : '#3D3D3D'
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: strengthColors[strength - 1] }}>
                    {strengthLabels[strength - 1]}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-sm text-[#DCDCDC]">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#959595]" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-10 bg-[#1a1a1a] border-[#3D3D3D] text-white placeholder:text-[#959595] focus:border-[#FF9F0D] focus:ring-[#FF9F0D] h-12"
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <Checkbox
                id="terms"
                checked={agreeTerms}
                onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                className="mt-1 border-[#3D3D3D] data-[state=checked]:bg-[#FF9F0D] data-[state=checked]:border-[#FF9F0D]"
              />
              <label htmlFor="terms" className="text-sm text-[#959595] cursor-pointer">
                I agree to the{' '}
                <Link to="#" className="text-[#FF9F0D] hover:text-[#FFCF83]">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="#" className="text-[#FF9F0D] hover:text-[#FFCF83]">
                  Privacy Policy
                </Link>
              </label>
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
                  Create Account
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
