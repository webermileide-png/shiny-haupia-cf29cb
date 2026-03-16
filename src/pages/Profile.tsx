import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, User, Mail, Phone, MapPin, Camera, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store';
import { toast } from 'sonner';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    country: user?.country || ''
  });

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  return (
    <div className="min-h-screen bg-[#151515]">
      {/* Header */}
      <header className="glass-effect border-b border-[#3D3D3D]">
        <div className="section-padding py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#151515]" />
              </div>
              <span className="text-lg font-semibold text-white">
                Invest<span className="text-[#FF9F0D]">Hub</span>
              </span>
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" className="text-white">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="section-padding py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="relative mb-8">
            <div className="h-32 bg-gradient-to-r from-[#FF9F0D]/30 to-[#FFCF83]/20 rounded-2xl" />
            <div className="absolute -bottom-12 left-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center border-4 border-[#151515]">
                  <User className="w-12 h-12 text-[#151515]" />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#3D3D3D] flex items-center justify-center text-[#959595] hover:text-white transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-semibold text-white">{user?.name}</h1>
                <p className="text-[#959595]">{user?.email}</p>
              </div>
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button 
                      onClick={() => setIsEditing(false)} 
                      className="btn-secondary"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSave} 
                      className="btn-primary"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={() => setIsEditing(true)} 
                    className="btn-primary"
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </div>

            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="bg-[#1a1a1a] border border-[#3D3D3D]">
                <TabsTrigger value="profile" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="kyc" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
                  <MapPin className="w-4 h-4 mr-2" />
                  KYC Verification
                </TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                  <CardHeader>
                    <CardTitle className="text-white">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-[#DCDCDC] flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Full Name
                        </Label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          disabled={!isEditing}
                          className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1 disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <Label className="text-[#DCDCDC] flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Address
                        </Label>
                        <Input
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          disabled={!isEditing}
                          className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1 disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <Label className="text-[#DCDCDC] flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Phone Number
                        </Label>
                        <Input
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          disabled={!isEditing}
                          placeholder="+1 (555) 000-0000"
                          className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1 disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <Label className="text-[#DCDCDC] flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Country
                        </Label>
                        <Input
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          disabled={!isEditing}
                          placeholder="United States"
                          className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1 disabled:opacity-50"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Stats */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-[#FF9F0D]">${user?.balance.toLocaleString()}</p>
                      <p className="text-[#959595] text-sm">Balance</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-[#3B82F6]">${user?.totalInvested.toLocaleString()}</p>
                      <p className="text-[#959595] text-sm">Invested</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-[#22C55E]">${user?.totalReturns.toLocaleString()}</p>
                      <p className="text-[#959595] text-sm">Returns</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="kyc">
                <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                  <CardHeader>
                    <CardTitle className="text-white">KYC Verification</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-xl mb-6">
                      <div>
                        <p className="text-white font-medium">Verification Status</p>
                        <p className="text-[#959595] text-sm">
                          Complete KYC to unlock all features
                        </p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        user?.kycStatus === 'verified' 
                          ? 'bg-[#22C55E]/20 text-[#22C55E]' 
                          : user?.kycStatus === 'pending'
                          ? 'bg-[#FF9F0D]/20 text-[#FF9F0D]'
                          : 'bg-[#EF4444]/20 text-[#EF4444]'
                      }`}>
                        {user?.kycStatus === 'verified' ? 'Verified' : 
                         user?.kycStatus === 'pending' ? 'Pending' : 'Not Verified'}
                      </span>
                    </div>

                    {user?.kycStatus !== 'verified' && (
                      <div className="space-y-4">
                        <div className="p-4 border border-dashed border-[#3D3D3D] rounded-xl text-center">
                          <p className="text-[#DCDCDC] mb-2">Upload ID Document</p>
                          <p className="text-[#959595] text-sm mb-4">
                            Passport, Driver's License, or National ID
                          </p>
                          <Button 
                            onClick={() => toast.success('Document upload coming soon')}
                            className="btn-secondary"
                          >
                            Upload Document
                          </Button>
                        </div>
                        <div className="p-4 border border-dashed border-[#3D3D3D] rounded-xl text-center">
                          <p className="text-[#DCDCDC] mb-2">Selfie Verification</p>
                          <p className="text-[#959595] text-sm mb-4">
                            Take a selfie to verify your identity
                          </p>
                          <Button 
                            onClick={() => toast.success('Selfie verification coming soon')}
                            className="btn-secondary"
                          >
                            Start Verification
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
