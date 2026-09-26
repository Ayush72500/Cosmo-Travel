import React from 'react';
import { Compass, Search, Award, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C85A32]/10 text-[#C85A32] text-xs font-semibold">
          <Compass className="w-3.5 h-3.5" />
          <span>Our Vision & Story</span>
        </div>

        <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#2C1810]">
          About Cosmo Travel
        </h1>

        <p className="text-[#5C4D46] text-base sm:text-lg leading-relaxed">
          Cosmo Travel is dedicated to helping travelers explore the rich tapestry of India. From heritage palaces in Rajasthan to sun-kissed beaches in Goa and world-renowned culinary sanctuaries in Delhi and Mumbai, we connect you with extraordinary stays and unforgettable dining experiences.
        </p>
      </div>

      {/* 3 Core Cards: Discover, Choose, Experience */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Discover */}
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD5] shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center mx-auto border border-[#E8DFD5]">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
            Discover
          </h3>
          <p className="text-sm text-[#7C6C63] leading-relaxed">
            Explore handpicked luxury stays, boutique resorts, and iconic dining spots across India’s most vibrant cities.
          </p>
        </div>

        {/* Card 2: Choose */}
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD5] shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center mx-auto border border-[#E8DFD5]">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
            Choose
          </h3>
          <p className="text-sm text-[#7C6C63] leading-relaxed">
            Find tailored accommodations and dining options with transparent pricing, verified ratings, and authentic reviews.
          </p>
        </div>

        {/* Card 3: Experience */}
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD5] shadow-sm hover:shadow-md transition-shadow text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center mx-auto border border-[#E8DFD5]">
            <HeartHandshake className="w-7 h-7" />
          </div>
          <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
            Experience
          </h3>
          <p className="text-sm text-[#7C6C63] leading-relaxed">
            Immerse yourself in authentic Indian hospitality, rich regional culinary arts, and cherished travel memories.
          </p>
        </div>

      </div>

      {/* Quote / Mission Banner */}
      <div className="bg-[#FAF6F0] rounded-3xl p-8 sm:p-10 border border-[#E8DFD5] text-center space-y-3 max-w-3xl mx-auto">
        <span className="font-serif-heading italic text-xl sm:text-2xl text-[#2C1810] block">
          "At Cosmo Travel, we believe travel is the art of connecting places, cultures, and memories into an effortless journey."
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-[#C85A32]">
          Cosmo Travel Team
        </span>
      </div>

    </div>
  );
}
