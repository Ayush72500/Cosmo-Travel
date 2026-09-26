import React from 'react';
import { Link } from 'react-router-dom';

export default function DestinationCard({ destination }) {
  return (
    <Link
      to={`/hotels?destination=${encodeURIComponent(destination.name)}`}
      className="group block space-y-2.5 transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Rounded Image */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#E8DFD5] shadow-xs border border-[#E8DFD5]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Text Info Below Image (Matching Picture Template) */}
      <div className="px-1 text-left">
        <h3 className="font-serif-heading text-base font-bold text-[#2C1810] group-hover:text-[#C85A32] transition-colors leading-tight">
          {destination.name}
        </h3>
        <p className="text-xs text-[#7C6C63] font-normal mt-0.5">
          {destination.stayCount}
        </p>
      </div>
    </Link>
  );
}
