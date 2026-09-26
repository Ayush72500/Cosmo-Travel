import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import DestinationCard from '../components/DestinationCard';
import HotelCard from '../components/HotelCard';
import RestaurantCard from '../components/RestaurantCard';
import { destinations } from '../data/destinations';
import { getHotels, getRestaurants } from '../services/api';

export default function Home() {
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [hotelsRes, restRes] = await Promise.all([
          getHotels(),
          getRestaurants(),
        ]);

        if (isMounted) {
          if (hotelsRes?.success) setFeaturedHotels(hotelsRes.data.slice(0, 4));
          if (restRes?.success) setFeaturedRestaurants(restRes.data.slice(0, 4));
        }
      } catch (err) {
        console.error('API Connection Error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchHomeData();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-4">
        <div className="relative max-w-7xl mx-auto min-h-[560px] lg:min-h-[620px] rounded-3xl overflow-hidden shadow-xl border border-[#E8DFD5] flex flex-col justify-between p-6 sm:p-10 lg:p-12">
          
          {/* Main Hero Background Image */}
          <img
            src="/hero-bg.jpg"
            alt="Cosmo Travel - Explore India"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Soft warm gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/85 via-[#FAF6F0]/50 to-transparent sm:w-3/5" />

          {/* Hero Left Content */}
          <div className="relative z-10 max-w-xl space-y-4 pt-2 sm:pt-6">
            <h1 className="font-serif-heading text-4xl sm:text-6xl font-extrabold text-[#2C1810] leading-[1.15] tracking-tight">
              Explore India.<br />
              <span className="font-serif-heading font-bold text-[#2C1810]">Stay. Dine. Discover.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#4E3930] leading-relaxed max-w-md font-semibold">
              Find beautiful stays and memorable dining experiences across India's most exciting destinations.
            </p>
          </div>

          {/* Floating Search Box */}
          <div className="relative z-10 pt-6">
            <SearchBar initialTab="hotels" />
          </div>

        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2C1810]">
            Explore India's most-loved destinations
          </h2>
          <Link
            to="/hotels"
            className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C85A32] hover:underline"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* HOTELS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2C1810]">
            Stay somewhere special
          </h2>
          <Link
            to="/hotels"
            className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C85A32] hover:underline"
          >
            View All Hotels <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="w-8 h-8 text-[#C85A32] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel._id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* RESTAURANTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2C1810]">
            Discover unforgettable dining
          </h2>
          <Link
            to="/restaurants"
            className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C85A32] hover:underline"
          >
            View All Restaurants <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="w-8 h-8 text-[#C85A32] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      {/* AI TRIP PLANNER TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF6F0] rounded-3xl p-8 sm:p-10 border border-[#E8DFD5] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2C1810]">
              Your AI travel companion is coming soon.
            </h3>
            <p className="text-xs sm:text-sm text-[#7C6C63]">
              Plan your perfect journey with personalized travel ideas.
            </p>
          </div>

          <button
            disabled
            className="px-6 py-3 rounded-xl bg-[#E8DFD5] text-[#7C6C63] text-xs font-semibold cursor-not-allowed whitespace-nowrap flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Coming Soon</span>
          </button>
        </div>
      </section>

    </div>
  );
}
