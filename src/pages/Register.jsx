import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, User, Mail, Lock, Shield, Eye, EyeOff, Store } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  
  // State variables
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer', // default role
    restaurantName: '' // conditional field
  });
  
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Validate form
  const validateForm = () => {
    const tempErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      tempErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email format';
    }

    // Password validation
    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    // Conditional Restaurant Name validation
    if (formData.role === 'restaurant' && !formData.restaurantName.trim()) {
      tempErrors.restaurantName = 'Restaurant name is required for partners';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API registration lag
    setTimeout(() => {
      // Get existing users or empty array
      const existingUsers = JSON.parse(localStorage.getItem('biteswift_users') || '[]');
      
      // Check if user already exists
      const userExists = existingUsers.some(u => u.email.toLowerCase() === formData.email.toLowerCase());
      
      if (userExists) {
        setErrors({ email: 'A user with this email is already registered.' });
        setIsSubmitting(false);
        return;
      }
      
      // Save new user profile
      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password, // In a real app we'd hash this
        role: formData.role,
        restaurantName: formData.role === 'restaurant' ? formData.restaurantName : null
      };
      
      existingUsers.push(newUser);
      localStorage.setItem('biteswift_users', JSON.stringify(existingUsers));
      
      setIsSubmitting(false);
      
      // Redirect to login with state for showing a registration success alert
      navigate('/login', { state: { registeredEmail: formData.email, successMsg: 'Account created successfully! Please log in.' } });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-stretch text-slate-800">
      
      {/* Left Column - Branding and Visuals (Hidden on small screens) */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 relative flex-col justify-between p-12 text-white overflow-hidden">
        {/* Floating circles background */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        
        {/* Top Header branding */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <span className="bg-white text-orange-600 p-2 rounded-xl shadow-md">
            <ShoppingBag className="w-6 h-6" />
          </span>
          <span className="font-black text-2xl tracking-tight">BiteSwift</span>
        </div>

        {/* Hero message & Value Prop */}
        <div className="my-auto max-w-md space-y-6">
          <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block">
            Join the BiteSwift Family
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            Satisfy Craving. Support Local.
          </h2>
          <p className="text-orange-50 font-medium leading-relaxed">
            Register today and experience lightning-fast food delivery or launch your restaurant's digital storefront with zero stress.
          </p>
          
          <div className="flex items-center gap-6 pt-4">
            <div>
              <h3 className="text-3xl font-black">20 min</h3>
              <p className="text-xs text-orange-100 mt-0.5">Average delivery speed</p>
            </div>
            <div className="border-l border-white/20 h-10"></div>
            <div>
              <h3 className="text-3xl font-black">500+</h3>
              <p className="text-xs text-orange-100 mt-0.5">Top-rated partners</p>
            </div>
          </div>
        </div>

        {/* Small Footer banner */}
        <p className="text-xs text-orange-100/80">
          © {new Date().getFullYear()} BiteSwift Deliveries Inc. All rights reserved.
        </p>
      </div>

      {/* Right Column - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 bg-white">
        <div className="max-w-md w-full">
          
          {/* Logo on Mobile */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <span className="bg-orange-500 text-white p-1.5 rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800">BiteSwift</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Get Started</h1>
            <p className="text-sm text-slate-500 mt-1.5">
              Already have an account?{' '}
              <Link to="/login" className="text-orange-600 hover:text-orange-700 font-bold hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className={`block w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all ${
                    errors.name ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : 'border-slate-200'
                  }`}
                />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>}
            </div>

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
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`block w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all ${
                    errors.email ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : 'border-slate-200'
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
            </div>

            {/* Role Select */}
            <div>
              <label htmlFor="role" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                I want to join as a:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'customer' })}
                  className={`py-3 px-4 border-2 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                    formData.role === 'customer'
                      ? 'border-orange-500 bg-orange-50/30 text-orange-600'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'restaurant' })}
                  className={`py-3 px-4 border-2 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                    formData.role === 'restaurant'
                      ? 'border-orange-500 bg-orange-50/30 text-orange-600'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  Restaurant Partner
                </button>
              </div>
            </div>

            {/* Restaurant Name (Conditional) */}
            {formData.role === 'restaurant' && (
              <div className="transition-all duration-300">
                <label htmlFor="restaurantName" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Restaurant Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Store className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="restaurantName"
                    id="restaurantName"
                    value={formData.restaurantName}
                    onChange={handleChange}
                    placeholder="e.g. Gourmet Burger Co."
                    className={`block w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all ${
                      errors.restaurantName ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : 'border-slate-200'
                    }`}
                  />
                </div>
                {errors.restaurantName && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.restaurantName}</p>}
              </div>
            )}

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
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
              {isSubmitting ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
