import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Utensils, Hotel, ArrowRight } from 'lucide-react';

export default function SearchBar({ initialTab = 'hotels' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const navigate = useNavigate();

  // Search input state - Destination ONLY
  const [destination, setDestination] = useState('');

  const handleHotelSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.append('destination', destination);
    navigate(`/hotels?${params.toString()}`);
  };

  const handleRestaurantSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.append('destination', destination);
    navigate(`/restaurants?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-[#E8DFD5] p-4 sm:p-5 text-left">
      {/* Tabs on Top of Search Card */}
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('hotels')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'hotels'
              ? 'bg-[#FAF6F0] text-[#C85A32] border border-[#C85A32]/30 shadow-xs'
              : 'text-[#7C6C63] hover:text-[#2C1810]'
          }`}
        >
          <Hotel className="w-4 h-4 text-[#C85A32]" />
          <span>Hotels</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('restaurants')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'restaurants'
              ? 'bg-[#FAF6F0] text-[#C85A32] border border-[#C85A32]/30 shadow-xs'
              : 'text-[#7C6C63] hover:text-[#2C1810]'
          }`}
        >
          <Utensils className="w-4 h-4 text-[#C85A32]" />
          <span>Restaurants</span>
        </button>
      </div>

      {/* HOTELS FORM - Destination ONLY */}
      {activeTab === 'hotels' ? (
        <form onSubmit={handleHotelSearch} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32]" /> Destination
            </label>
            <input
              type="text"
              placeholder="Where to? (e.g. Patna, Delhi, Vadodara...)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] placeholder-[#A09388] focus:outline-none focus:border-[#C85A32]"
            />
          </div>

          <button
            type="submit"
            className="sm:w-auto bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3 px-6 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-sm whitespace-nowrap"
          >
            <span>Search Hotels</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      ) : (
        /* RESTAURANTS FORM - Destination ONLY */
        <form onSubmit={handleRestaurantSearch} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32]" /> Destination
            </label>
            <input
              type="text"
              placeholder="Where to? (e.g. Patna, Delhi, Vadodara...)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] placeholder-[#A09388] focus:outline-none focus:border-[#C85A32]"
            />
          </div>

          <button
            type="submit"
            className="sm:w-auto bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3 px-6 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-sm whitespace-nowrap"
          >
            <span>Find Restaurants</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
