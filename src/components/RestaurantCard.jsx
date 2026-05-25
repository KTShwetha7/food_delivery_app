import React from 'react';
import { Star, Clock, Heart } from 'lucide-react';

export default function RestaurantCard({ restaurant, onViewMenu }) {
  const { name, category, rating, reviewsCount, time, deliveryFee, image, featured, distance } = restaurant;

  return (
    <div 
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/50 hover:border-slate-300/40 transition-all duration-300 group flex flex-col justify-between"
    >
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {featured && (
          <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider shadow-sm">
            Featured
          </span>
        )}
        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-slate-600 hover:text-red-500 transition-colors shadow-sm">
          <Heart className="w-4 h-4" />
        </button>
        <span className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-lg">
          {distance}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
              {category}
            </span>
            <div className="flex items-center gap-1 text-slate-800 text-xs font-bold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{rating}</span>
              <span className="text-slate-400 font-normal">({reviewsCount})</span>
            </div>
          </div>

          <h3 className="font-extrabold text-slate-800 text-base leading-tight group-hover:text-orange-600 transition-colors">
            {name}
          </h3>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {time}
            </span>
            <span className="font-semibold text-slate-700">
              Del: {deliveryFee}
            </span>
          </div>
          
          <button 
            onClick={() => onViewMenu && onViewMenu(restaurant)}
            className="w-full text-center bg-slate-50 hover:bg-orange-500 hover:text-white border border-slate-200 hover:border-orange-500 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer"
          >
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
}
