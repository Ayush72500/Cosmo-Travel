import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Globe, Share2, Send, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#FAF6F0] pt-16 pb-12 border-t border-[#3D261C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#3D261C]">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#C85A32] flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-serif-heading text-2xl font-bold text-[#FAF6F0] tracking-tight">
                Cosmo Travel
              </span>
            </div>
            <p className="text-sm text-[#D5C7B8] leading-relaxed">
              Discover beautiful stays and unforgettable dining experiences across India's most iconic destinations.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-[#3D261C] flex items-center justify-center text-[#FAF6F0] hover:bg-[#C85A32] transition-colors" aria-label="Globe">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#3D261C] flex items-center justify-center text-[#FAF6F0] hover:bg-[#C85A32] transition-colors" aria-label="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#3D261C] flex items-center justify-center text-[#FAF6F0] hover:bg-[#C85A32] transition-colors" aria-label="Send">
                <Send className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#3D261C] flex items-center justify-center text-[#FAF6F0] hover:bg-[#C85A32] transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#C85A32] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D5C7B8]">
              <li>
                <Link to="/hotels" className="hover:text-white transition-colors">Hotels</Link>
              </li>
              <li>
                <Link to="/restaurants" className="hover:text-white transition-colors">Restaurants</Link>
              </li>
              <li>
                <span className="text-[#9A8A7C] flex items-center gap-2 cursor-not-allowed">
                  AI Trip Planner <span className="text-[10px] bg-[#C85A32]/20 text-[#C85A32] px-2 py-0.5 rounded-full">Coming Soon</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#C85A32] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D5C7B8]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Destination Highlights */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#C85A32] mb-4">
              Popular Cities
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {['Mumbai', 'Delhi', 'Goa', 'Jaipur', 'Bengaluru', 'Hyderabad'].map((city) => (
                <Link
                  key={city}
                  to={`/hotels?destination=${encodeURIComponent(city)}`}
                  className="px-3 py-1.5 rounded-lg bg-[#3D261C] text-[#D5C7B8] hover:text-white hover:bg-[#C85A32] transition-colors"
                >
                  {city}
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9A8A7C]">
          <p>© 2026 Cosmo Travel. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Crafted with warmth for Indian Journeys.</p>
        </div>
      </div>
    </footer>
  );
}
