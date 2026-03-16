import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from '@/store';

// Pages
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import Dashboard from '@/pages/Dashboard';
import AdminDashboard from '@/pages/AdminDashboard';
import InvestmentCategories from '@/pages/InvestmentCategories';
import InvestmentPlans from '@/pages/InvestmentPlans';
import CategoryDetail from '@/pages/CategoryDetail';
import Transactions from '@/pages/Transactions';
import Profile from '@/pages/Profile';
import NotFound from '@/pages/NotFound';

// Components
import Preloader from '@/components/Preloader';
import ProtectedRoute from '@/components/ProtectedRoute';
import AdminRoute from '@/components/AdminRoute';
import SupportChat from '@/components/SupportChat';

function App() {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Initialize any app-wide settings
  }, []);

  return (
    <Router>
      <Preloader />
      <SupportChat />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage />} 
        />
        
        {/* Investment Routes */}
        <Route path="/investments" element={<InvestmentCategories />} />
        <Route path="/investments/:slug" element={<CategoryDetail />} />
        <Route path="/plans" element={<InvestmentPlans />} />
        
        {/* Protected User Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Route>
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
