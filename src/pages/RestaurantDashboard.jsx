import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, LogOut, CheckCircle, Clock, ToggleLeft, 
  ToggleRight, Award, DollarSign, TrendingUp, Users, PlusCircle 
} from 'lucide-react';

export default function RestaurantDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'Chef Owner', email: 'restaurant@biteswift.com', restaurantName: 'Swift Bites Kitchen' });
  const [activeOrders, setActiveOrders] = useState([
    {
      id: 1045,
      customerName: "Jane Doe",
      items: "2x Gourmet Truffle Burger, 1x Large Sweet Potato Fries",
      time: "10:14 AM",
      total: "$32.48",
      status: "Incoming"
    },
    {
      id: 1044,
      customerName: "John Smith",
      items: "1x Woodfired Margherita Pizza, 1x Diet Soda",
      time: "9:58 AM",
      total: "$18.99",
      status: "Preparing"
    },
    {
      id: 1043,
      customerName: "Alice Johnson",
      items: "3x Spicy Tuna Roll, 1x Seaweed Salad",
      time: "9:45 AM",
      total: "$42.50",
      status: "Ready"
    }
  ]);

  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Gourmet Truffle Burger", price: "$14.99", inStock: true },
    { id: 2, name: "Woodfired Margherita Pizza", price: "$15.99", inStock: true },
    { id: 3, name: "Spicy Tuna Roll", price: "$12.99", inStock: true },
    { id: 4, name: "Sweet Potato Fries", price: "$4.99", inStock: true },
    { id: 5, name: "Green Garden Salad", price: "$9.99", inStock: false }
  ]);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.role === 'restaurant') {
          setUser({
            name: parsed.name,
            email: parsed.email,
            restaurantName: parsed.restaurantName || `${parsed.name}'s Kitchen`
          });
        } else {
          // If logged in as customer, redirect
          navigate('/customer-dashboard');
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

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    if (newStatus === 'Delivered') {
      setActiveOrders(activeOrders.filter(order => order.id !== orderId));
    } else {
      setActiveOrders(activeOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    }
  };

  const toggleStock = (itemId) => {
    setMenuItems(menuItems.map(item => 
      item.id === itemId ? { ...item, inStock: !item.inStock } : item
    ));
  };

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
                BiteSwift Partner
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                  {user.restaurantName.charAt(0)}
                </div>
                <div className="text-left hidden sm:block">
                  <span className="text-sm font-bold text-slate-800 block leading-tight">
                    {user.restaurantName}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block">
                    Logged in as {user.name}
                  </span>
                </div>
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

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <span className="bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Merchant Console
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Manage Your Business
          </h1>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase">Today's Revenue</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-0.5">$384.50</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase">Total Orders</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-0.5">24</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase">Conversion Rate</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-0.5">4.2%</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-bold uppercase">Store Rating</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-0.5">4.8 ★</h3>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active Orders List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/60">
              <h2 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                Active Orders ({activeOrders.length})
              </h2>

              {activeOrders.length > 0 ? (
                <div className="space-y-4">
                  {activeOrders.map((order) => (
                    <div 
                      key={order.id} 
                      className={`border rounded-2xl p-5 transition-all ${
                        order.status === 'Incoming' 
                          ? 'border-orange-200 bg-orange-50/20' 
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-extrabold text-slate-800 text-sm">
                            Order #{order.id}
                          </span>
                          <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider ${
                            order.status === 'Incoming' 
                              ? 'bg-amber-100 text-amber-800' 
                              : order.status === 'Preparing'
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-400">{order.time}</span>
                      </div>

                      <div className="text-slate-600 text-xs mb-4">
                        <span className="font-semibold block text-slate-700 mb-0.5">Customer: {order.customerName}</span>
                        <p>{order.items}</p>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                        <span className="font-black text-slate-900 text-base">
                          {order.total}
                        </span>

                        <div className="flex items-center gap-2">
                          {order.status === 'Incoming' && (
                            <>
                              <button 
                                onClick={() => handleUpdateOrderStatus(order.id, 'Preparing')}
                                className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors active:scale-95 shadow-sm"
                              >
                                Accept Order
                              </button>
                              <button 
                                onClick={() => handleUpdateOrderStatus(order.id, 'Delivered')} // just clear it
                                className="border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold px-4 py-2 rounded-xl transition-colors active:scale-95"
                              >
                                Decline
                              </button>
                            </>
                          )}
                          {order.status === 'Preparing' && (
                            <button 
                              onClick={() => handleUpdateOrderStatus(order.id, 'Ready')}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors active:scale-95 shadow-sm"
                            >
                              Mark Ready
                            </button>
                          )}
                          {order.status === 'Ready' && (
                            <button 
                              onClick={() => handleUpdateOrderStatus(order.id, 'Delivered')}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors active:scale-95 shadow-sm flex items-center gap-1"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              Handover to Rider
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400">
                  <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                  <p className="font-bold text-sm">All caught up!</p>
                  <p className="text-xs">No active orders right now.</p>
                </div>
              )}
            </div>
          </div>

          {/* Menu Management */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/60">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Menu Management
                </h2>
                <button className="text-orange-600 hover:text-orange-700 transition-colors">
                  <PlusCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {menuItems.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs sm:text-sm">{item.name}</h4>
                      <span className="text-xs font-bold text-slate-500 block mt-0.5">{item.price}</span>
                    </div>

                    <button 
                      onClick={() => toggleStock(item.id)}
                      className="transition-all active:scale-95"
                    >
                      {item.inStock ? (
                        <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <span>In Stock</span>
                          <ToggleRight className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                          <span>Sold Out</span>
                          <ToggleLeft className="w-5 h-5 text-slate-400" />
                        </div>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
