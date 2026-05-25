import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Mail, Lock, Eye, EyeOff, Info } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // State variables
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Read state from location (redirected from register)
  useEffect(() => {
    if (location.state) {
      if (location.state.successMsg) {
        setSuccessMsg(location.state.successMsg);
      }
      if (location.state.registeredEmail) {
        setEmail(location.state.registeredEmail);
      }
    }
  }, [location]);

  // Quick fill default credentials for testing
  const handleQuickFill = (role) => {
    if (role === 'customer') {
      setEmail('customer@biteswift.com');
      setPassword('password');
    } else {
      setEmail('restaurant@biteswift.com');
      setPassword('password');
    }
    // Clear errors
    setErrors({});
  };

  // Validate form
  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Please enter a valid email format';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Submit login
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSuccessMsg('');

    // Simulate login lag
    setTimeout(() => {
      // 1. Check custom registered users from localStorage
      const users = JSON.parse(localStorage.getItem('biteswift_users') || '[]');
      let user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

      // 2. Fallback to default test credentials
      if (!user) {
        if (email.toLowerCase() === 'customer@biteswift.com' && password === 'password') {
          user = { name: 'Sarah Smith', email: 'customer@biteswift.com', role: 'customer' };
        } else if (email.toLowerCase() === 'restaurant@biteswift.com' && password === 'password') {
          user = { name: 'Chef Mario', email: 'restaurant@biteswift.com', role: 'restaurant', restaurantName: 'Bella Italia Pizzeria' };
        }
      }

      if (!user) {
        setErrors({ form: 'Invalid email address or password combination.' });
        setIsSubmitting(false);
        return;
      }

      // Save session in localStorage
      localStorage.setItem('currentUser', JSON.stringify(user));
      setIsSubmitting(false);

      // Role-based routing
      if (user.role === 'customer') {
        navigate('/customer-dashboard');
      } else if (user.role === 'restaurant') {
        navigate('/restaurant-dashboard');
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-stretch text-slate-800">
      
      {/* Left Column - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 relative flex-col justify-between p-12 text-white overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <span className="bg-white text-orange-600 p-2 rounded-xl shadow-md">
            <ShoppingBag className="w-6 h-6" />
          </span>
          <span className="font-black text-2xl tracking-tight">BiteSwift</span>
        </div>

        <div className="my-auto max-w-md space-y-6">
          <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block">
            Welcome Back Partner
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            Deliciousness, Hand-Delivered.
          </h2>
          <p className="text-orange-50 font-medium leading-relaxed">
            Manage your store, track your orders, and monitor your delivery progress all from your personalized dashboard.
          </p>
        </div>

        <p className="text-xs text-orange-100/80">
          © {new Date().getFullYear()} BiteSwift Deliveries Inc. All rights reserved.
        </p>
      </div>

      {/* Right Column - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 bg-white">
        <div className="max-w-md w-full">
          
          {/* Logo on Mobile */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <span className="bg-orange-500 text-white p-1.5 rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800">BiteSwift</span>
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
            <p className="text-sm text-slate-500 mt-1.5">
              New to BiteSwift?{' '}
              <Link to="/register" className="text-orange-600 hover:text-orange-700 font-bold hover:underline">
                Create an account
              </Link>
            </p>
          </div>

          {/* Success message banner */}
          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 mb-5 text-sm font-semibold">
              {successMsg}
            </div>
          )}

          {/* Form error banner */}
          {errors.form && (
            <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4 mb-5 text-sm font-semibold">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors({...errors, email: ''}); }}
                  placeholder="name@example.com"
                  className={`block w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all ${
                    errors.email ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : 'border-slate-200'
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600 hover:underline">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors({...errors, password: ''}); }}
                  placeholder="Enter your password"
                  className={`block w-full pl-10 pr-10 py-2.5 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all ${
                    errors.password ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : 'border-slate-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold py-3 px-6 rounded-2xl shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 flex items-center justify-center gap-2 transition-all ${
                isSubmitting ? 'opacity-70 cursor-not-allowed' : 'active:scale-95'
              }`}
            >
              {isSubmitting ? <span>Authenticating...</span> : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick-test Helper Box */}
          <div className="mt-8 border border-slate-200 rounded-3xl p-5 bg-slate-50/50">
            <div className="flex items-center gap-2 mb-3 text-slate-700">
              <Info className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-extrabold uppercase tracking-wider">Quick Testing Accounts</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Click either card below to instantly populate credentials and try the role routing.</p>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickFill('customer')}
                className="p-3 border border-slate-200 hover:border-orange-500 hover:bg-orange-50/20 bg-white rounded-2xl text-left transition-all hover:shadow-sm"
              >
                <span className="text-xs font-bold text-slate-800 block">Customer View</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">customer@biteswift.com</span>
              </button>
              
              <button
                type="button"
                onClick={() => handleQuickFill('restaurant')}
                className="p-3 border border-slate-200 hover:border-orange-500 hover:bg-orange-50/20 bg-white rounded-2xl text-left transition-all hover:shadow-sm"
              >
                <span className="text-xs font-bold text-slate-800 block">Restaurant View</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">restaurant@biteswift.com</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
