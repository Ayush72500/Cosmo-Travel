import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';

export default function RestaurantCard({ restaurant }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD5] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col h-full text-left">
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DFD5]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Heart / Favorite icon toggle */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#2C1810] hover:text-[#C85A32] transition-colors shadow-xs"
          aria-label="Favorite"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#C85A32] text-[#C85A32]' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
        <div>
          <h3 className="font-serif-heading text-base font-bold text-[#2C1810] group-hover:text-[#C85A32] transition-colors line-clamp-1">
            <Link to={`/restaurant/${restaurant.id}`}>{restaurant.name}</Link>
          </h3>
          <p className="text-xs text-[#7C6C63] mt-0.5">{restaurant.city}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs font-semibold text-[#2C1810]">
          <Star className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]" />
          <span>{restaurant.rating}</span>
          <span className="text-[#7C6C63] font-normal">({restaurant.reviews})</span>
        </div>

        {/* Price Category */}
        <div className="pt-2 border-t border-[#F2ECE4] flex items-center justify-between">
          <span className="text-sm font-bold text-[#2C1810]">
            {restaurant.priceCategory}
          </span>

          <Link
            to={`/restaurant/${restaurant.id}`}
            className="text-xs font-semibold text-[#C85A32] hover:underline"
          >
            Explore →
          </Link>
        </div>
      </div>
    </div>
  );
}
