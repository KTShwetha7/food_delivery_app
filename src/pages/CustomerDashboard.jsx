import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, Star, Clock, LogOut, ShoppingBag, 
  ChevronRight, Compass, ShieldCheck, Heart, User 
} from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'Foodie Friend', email: 'customer@biteswift.com' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.role === 'customer') {
          setUser(parsed);
        } else {
          // If logged in as restaurant, redirect
          navigate('/restaurant-dashboard');
        }
      } catch (e) {
        console.error(e);
        navigate('/login');
      }
    } else {
      // If not logged in, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const categories = ['All', 'Pizza', 'Burgers', 'Sushi', 'Desserts', 'Healthy', 'Indian'];

  const restaurants = [
    {
      id: 1,
      name: "Gourmet Truffle Burger Co.",
      category: "Burgers",
      rating: 4.8,
      reviewsCount: "1.2k+",
      time: "20-30 min",
      deliveryFee: "Free",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      featured: true,
      distance: "1.2 miles"
    },
    {
      id: 2,
      name: "Bella Italia Pizzeria",
      category: "Pizza",
      rating: 4.7,
      reviewsCount: "850+",
      time: "15-25 min",
      deliveryFee: "$1.99",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      featured: true,
      distance: "0.8 miles"
    },
    {
      id: 3,
      name: "Sakura Sushi Zen",
      category: "Sushi",
      rating: 4.9,
      reviewsCount: "540+",
      time: "30-40 min",
      deliveryFee: "$2.99",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
      featured: false,
      distance: "2.5 miles"
    },
    {
      id: 4,
      name: "Sweet Dreams Patisserie",
      category: "Desserts",
      rating: 4.6,
      reviewsCount: "320+",
      time: "10-20 min",
      deliveryFee: "Free",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
      featured: false,
      distance: "1.7 miles"
    },
    {
      id: 5,
      name: "Green Garden Organics",
      category: "Healthy",
      rating: 4.5,
      reviewsCount: "420+",
      time: "20-35 min",
      deliveryFee: "$0.99",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
      featured: false,
      distance: "2.1 miles"
    },
    {
      id: 6,
      name: "Taj Mahal Delights",
      category: "Indian",
      rating: 4.7,
      reviewsCount: "980+",
      time: "25-35 min",
      deliveryFee: "$1.49",
      image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?auto=format&fit=crop&w=600&q=80",
      featured: false,
      distance: "3.0 miles"
    }
  ];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          restaurant.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || restaurant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-2 rounded-xl">
                <ShoppingBag className="w-5 h-5" />
              </span>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                BiteSwift
              </span>
            </div>

            {/* Address selector */}
            <div className="hidden md:flex items-center gap-2 text-slate-600 bg-slate-100 px-4 py-1.5 rounded-full text-sm">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span className="font-medium text-slate-700">Delivering to: </span>
              <span>123 Gourmet Street, Downtown</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="text-sm font-semibold hidden sm:inline-block text-slate-700">
                  {user.name}
                </span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-slate-500 hover:text-orange-600 font-medium text-sm transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome & Order Tracking banner */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[200px]">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
            <div>
              <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Welcome back
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                Hey {user.name.split(' ')[0]}!
              </h1>
              <p className="mt-2 text-orange-50/90 font-medium max-w-md">
                Craving resolved! Get your favorite meals delivered at lightning speed.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button 
                onClick={() => {
                  const el = document.getElementById('restaurants-list');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-orange-600 hover:bg-orange-50 px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm hover:shadow active:scale-95 text-sm"
              >
                Explore Restaurants
              </button>
              <div className="flex items-center gap-1 bg-black/15 px-4 py-2 rounded-xl text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>100% Safe Delivery Guarantee</span>
              </div>
            </div>
          </div>

          {/* Active Order Tracker */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/60">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                <Clock className="w-5 h-5 text-orange-500" />
                Active Order
              </h2>
              <span className="text-xs font-extrabold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full animate-pulse">
                In Progress
              </span>
            </div>
            
            <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 mb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Bella Italia Pizzeria</h3>
                  <p className="text-xs text-slate-500">1x Gourmet Margherita Pizza</p>
                </div>
                <span className="font-bold text-orange-600 text-sm">$18.99</span>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> Est. arrival: 15 mins
              </p>
            </div>

            {/* Visual Tracking Steps */}
            <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
              <div className="flex items-start gap-3 relative">
                <span className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold ring-4 ring-emerald-50">✓</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Order Confirmed</h4>
                  <p className="text-[10px] text-slate-500">Accepted by restaurant at 10:12 AM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 relative animate-pulse">
                <span className="w-6.5 h-6.5 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold ring-4 ring-orange-50">2</span>
                <div>
                  <h4 className="text-xs font-bold text-orange-600">Preparing Food</h4>
                  <p className="text-[10px] text-slate-500">Chef is baking your pizza</p>
                </div>
              </div>

              <div className="flex items-start gap-3 relative opacity-50">
                <span className="w-6.5 h-6.5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold">3</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">On the Way</h4>
                  <p className="text-[10px] text-slate-500">Rider hasn't picked up yet</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Categories */}
        <div className="mb-8" id="restaurants-list">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Browse Local Flavors</h2>
              <p className="text-sm text-slate-500 mt-1">Discover delicious gourmet dishes ready for home delivery.</p>
            </div>
            
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 h-5 text-slate-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food, restaurants, cuisines..."
                className="block w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20 scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((res) => (
              <RestaurantCard 
                key={res.id} 
                restaurant={res} 
                onViewMenu={(restaurant) => alert(`Menu for ${restaurant.name} is coming soon!`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/50">
            <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-700 text-lg">No restaurants found</h3>
            <p className="text-slate-400 text-sm mt-1">Try resetting your search filters or searching for something else.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
