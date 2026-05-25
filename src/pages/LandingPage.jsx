import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingBag, Menu, X, ArrowRight, Search, MapPin, 
  Truck, Star, ShieldCheck, Clock, Map, Sparkles, ChevronRight,
  TrendingUp, Users, Heart
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [addressInput, setAddressInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Pizza');

  const categories = [
    { name: 'Pizza', count: 12, icon: '🍕' },
    { name: 'Burgers', count: 8, icon: '🍔' },
    { name: 'Sushi', count: 15, icon: '🍣' },
    { name: 'Healthy', count: 9, icon: '🥗' },
    { name: 'Desserts', count: 6, icon: '🍰' },
    { name: 'Asian', count: 11, icon: '🍜' }
  ];

  const features = [
    {
      icon: <Truck className="w-6 h-6 text-orange-600" />,
      title: "Lightning Fast Delivery",
      description: "Our optimized fleet ensures your food arrives hot, fresh, and on time. Average delivery is under 22 minutes.",
      badge: "Avg 22 Min"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-orange-600" />,
      title: "Trusted Restaurants Only",
      description: "We partner exclusively with top-rated local eateries and enforce strict hygiene audits for peace of mind.",
      badge: "100% Certified"
    },
    {
      icon: <Map className="w-6 h-6 text-orange-600" />,
      title: "Real-Time Tracking",
      description: "Watch your meal's journey step-by-step from the kitchen workspace straight to your doorstep on our interactive map.",
      badge: "Live GPS"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-orange-600" />,
      title: "Premium insulated Packaging",
      description: "Custom-built thermal containers ensure your milkshakes stay frosty and your woodfired pizzas stay steaming hot.",
      badge: "Fresh Lock"
    }
  ];

  const popularDishes = [
    {
      name: "Double Melt Truffle Burger",
      restaurant: "Gourmet Truffle Burger Co.",
      price: "$14.99",
      rating: "4.9",
      reviews: "210 reviews",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Prosciutto & Arugula Pizza",
      restaurant: "Bella Italia Pizzeria",
      price: "$17.50",
      rating: "4.8",
      reviews: "185 reviews",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Salmon Crunch Aburi Set",
      restaurant: "Sakura Sushi Zen",
      price: "$21.99",
      rating: "4.9",
      reviews: "320 reviews",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80"
    }
  ];

  const handleAddressSearch = (e) => {
    e.preventDefault();
    if (addressInput.trim()) {
      // Simulate finding restaurants and send to customer-dashboard or register
      navigate('/register');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
      
      {/* 1. NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-2.5 rounded-2xl shadow-md">
                <ShoppingBag className="w-5 h-5" />
              </span>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                BiteSwift
              </span>
            </div>

            {/* Desktop Navigation links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
              <a href="#features" className="hover:text-orange-500 transition-colors">Features</a>
              <a href="#popular-menu" className="hover:text-orange-500 transition-colors">Popular Menu</a>
              <a href="#how-it-works" className="hover:text-orange-500 transition-colors">How It Works</a>
              <Link to="/register" className="hover:text-orange-500 transition-colors">Join as Partner</Link>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <Link 
                to="/login" 
                className="text-slate-600 hover:text-orange-600 font-bold text-sm px-4 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-sm hover:shadow active:scale-95 transition-all duration-200"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200/80 px-4 py-6 space-y-4 shadow-inner">
            <a 
              href="#features" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-slate-700 font-bold hover:text-orange-600 py-1.5"
            >
              Features
            </a>
            <a 
              href="#popular-menu" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-slate-700 font-bold hover:text-orange-600 py-1.5"
            >
              Popular Menu
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-slate-700 font-bold hover:text-orange-600 py-1.5"
            >
              How It Works
            </a>
            <Link 
              to="/register" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-slate-700 font-bold hover:text-orange-600 py-1.5 border-b border-slate-100 pb-3"
            >
              Join as Partner
            </Link>

            <div className="flex flex-col gap-3 pt-2">
              <Link 
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-2xl text-sm"
              >
                Sign In
              </Link>
              <Link 
                to="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-2xl text-sm shadow-sm"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <header className="relative bg-white pt-10 pb-20 sm:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Left Content */}
            <div className="space-y-8 relative z-10 text-left">
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 px-3.5 py-1.5 rounded-full text-orange-600 font-extrabold text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Lightning speed delivery under 25 mins</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-900">
                Craving resolved.<br />
                We Deliver It <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">BiteSwift</span>.
              </h1>
              
              <p className="text-slate-500 text-base sm:text-lg max-w-lg leading-relaxed">
                Enjoy delicious culinary creations from your favorite local restaurants, delivered steaming hot to your doorstep by our prompt delivery experts.
              </p>

              {/* Address Locator Search Bar */}
              <form onSubmit={handleAddressSearch} className="flex items-stretch bg-slate-50 border border-slate-200 p-1.5 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500 max-w-xl transition-all">
                <div className="flex items-center gap-2 pl-3 flex-1">
                  <MapPin className="text-orange-500 w-5 h-5 flex-shrink-0" />
                  <input 
                    type="text"
                    required
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    placeholder="Enter your delivery address..."
                    className="bg-transparent border-none outline-none text-slate-700 text-sm w-full placeholder-slate-400"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow-sm flex items-center gap-1.5 active:scale-95"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Find Food</span>
                </button>
              </form>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a 
                  href="#popular-menu" 
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  Explore Menu
                </a>
                <Link 
                  to="/login"
                  className="border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm px-7 py-3 rounded-2xl shadow-sm hover:shadow transition-all active:scale-95"
                >
                  Login
                </Link>
              </div>

              {/* Hero Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100 max-w-md">
                <div>
                  <h3 className="text-2xl font-black text-slate-800">50k+</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">Happy foodies</p>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800">200+</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">Partner kitchens</p>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800">4.9 ★</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">App Store rating</p>
                </div>
              </div>

            </div>

            {/* Hero Right Visuals */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] bg-gradient-to-br from-orange-100 to-amber-100 rounded-full absolute -z-10 blur-xl"></div>
              
              {/* Main Food Picture */}
              <div className="relative max-w-sm sm:max-w-md lg:max-w-none animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" 
                  alt="Steaming Hot Food Platter"
                  className="rounded-3xl shadow-2xl border-4 border-white object-cover w-full h-[320px] sm:h-[400px] lg:h-[420px]"
                />
                
                {/* Floating Badge 1 - Delivery Speed */}
                <div className="absolute -left-6 top-1/4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-orange-100 text-orange-600">
                    <Truck className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Fastest Delivery</span>
                    <span className="text-xs font-bold text-slate-800">Under 25 Minutes</span>
                  </div>
                </div>

                {/* Floating Badge 2 - Live Courier */}
                <div className="absolute -right-6 bottom-1/4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600">
                    <Star className="w-5 h-5 fill-emerald-500" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Top Quality</span>
                    <span className="text-xs font-bold text-slate-800">Certified Hygiene</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* 3. VISUAL FEATURES SECTION */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
              Why BiteSwift?
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
              We focus on food quality & speedy service
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Discover a frictionless food purchasing journey built around speed, trust, and premium selection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="bg-white p-6 rounded-3xl border border-slate-200/50 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-slate-400">
                  <span>Standard</span>
                  <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md text-[10px]">
                    {feature.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. POPULAR DISHES / MENU SHOWCASE */}
      <section className="py-20 bg-white" id="popular-menu">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left">
              <span className="text-xs font-extrabold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Menu Preview
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
                Our Popular Culinary Selections
              </h2>
            </div>
            
            {/* Category selection bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mt-4 md:mt-0 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularDishes.map((dish, i) => (
              <div 
                key={i} 
                className="border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="h-48 overflow-hidden bg-slate-100 relative">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                    {selectedCategory}
                  </span>
                  <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-slate-600 hover:text-red-500 transition-colors shadow-sm">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="p-6 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {dish.restaurant}
                    </span>
                    <div className="flex items-center gap-1 text-slate-800 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{dish.rating}</span>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-slate-800 text-base leading-tight group-hover:text-orange-600 transition-colors">
                    {dish.name}
                  </h3>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                    <span className="font-black text-slate-900 text-lg">
                      {dish.price}
                    </span>
                    <Link 
                      to="/register"
                      className="bg-orange-50 hover:bg-orange-100 text-orange-600 font-extrabold text-xs px-4 py-2 rounded-xl transition-colors flex items-center gap-1"
                    >
                      <span>Order Now</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/register"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>Explore All Restaurants</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/50" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
              Easy Steps
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
              Getting delicious meals in 4 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm text-left relative">
              <span className="text-3xl font-black text-orange-100 absolute top-4 right-4">01</span>
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4 text-orange-600 font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Enter Location</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Provide your street delivery coordinates to list partner kitchens in your proximity.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm text-left relative">
              <span className="text-3xl font-black text-orange-100 absolute top-4 right-4">02</span>
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4 text-orange-600 font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Select Dish</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Browse hundreds of delicious, freshly cooked meals and append them to your cart.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm text-left relative">
              <span className="text-3xl font-black text-orange-100 absolute top-4 right-4">03</span>
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4 text-orange-600 font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Swift Delivery</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Our delivery partner picks it up immediately and rides to your location in thermal bags.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm text-left relative">
              <span className="text-3xl font-black text-orange-100 absolute top-4 right-4">04</span>
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4 text-orange-600 font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Enjoy Your Meal</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Receive the handover at your doorstep and enjoy delicious food while it is still fresh and hot.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION FOR MERCHANTS */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block">
            Own a Restaurant?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Partner with BiteSwift to Boost Your Sales
          </h2>
          <p className="text-orange-50 font-medium max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Expand your restaurant reach to thousands of local customers. We manage coordinates and couriers so you can focus on delicious food.
          </p>
          <div className="pt-4">
            <Link 
              to="/register"
              className="bg-white text-orange-600 hover:bg-orange-50 font-black text-sm px-8 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95 inline-flex items-center gap-2"
            >
              <span>Join as Restaurant Partner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Brand column */}
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2">
                <span className="bg-orange-500 text-white p-2 rounded-xl shadow-md">
                  <ShoppingBag className="w-5 h-5" />
                </span>
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  BiteSwift
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Super fast, high-quality local kitchen deliveries in under 25 minutes. Providing happiness at your doorstep.
              </p>
            </div>

            {/* Quick links */}
            <div className="text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press & Media</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Support links */}
            <div className="text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Support</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Merchant Login</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Partner Register</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="text-left space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Stay Hungry, Stay Updated</h4>
              <p className="text-xs text-slate-500">Subscribe to our newsletter for exclusive discounts and trending recipes.</p>
              
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email..." 
                  className="bg-slate-800 border border-slate-700 px-3.5 py-2 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-orange-500 w-full"
                />
                <button 
                  onClick={() => alert('Subscribed!')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors shadow-sm"
                >
                  Join
                </button>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600">
            <p>© {new Date().getFullYear()} BiteSwift Deliveries Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Cookies Settings</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
