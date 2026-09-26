import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X, Sparkles, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAiNotice, setShowAiNotice] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  // Read stored user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing stored user:', e);
      }
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    window.location.reload();
  };

  const handleAiClick = (e) => {
    e.preventDefault();
    setShowAiNotice(true);
    setTimeout(() => setShowAiNotice(false), 3000);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E8DFD5] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-[#C85A32] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-heading text-2xl font-bold text-[#2C1810] tracking-tight block">
                Cosmo Travel
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#C85A32] font-semibold -mt-1 block">
                Indian Journey
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2C1810]">
            <Link
              to="/hotels"
              className={`hover:text-[#C85A32] transition-colors ${
                isActive('/hotels') ? 'text-[#C85A32] font-semibold' : ''
              }`}
            >
              Hotels
            </Link>
            <Link
              to="/restaurants"
              className={`hover:text-[#C85A32] transition-colors ${
                isActive('/restaurants') ? 'text-[#C85A32] font-semibold' : ''
              }`}
            >
              Restaurants
            </Link>
            
            {/* AI Trip Planner button */}
            <div className="relative">
              <button
                onClick={handleAiClick}
                className="flex items-center gap-1.5 text-[#5C4D46] hover:text-[#C85A32] transition-colors cursor-pointer"
              >
                <span>AI Trip Planner</span>
                <span className="text-[10px] bg-[#C85A32]/10 text-[#C85A32] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#C85A32]/20">
                  <Sparkles className="w-2.5 h-2.5" /> Coming Soon
                </span>
              </button>

              {showAiNotice && (
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-[#2C1810] text-white text-xs px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap z-50 animate-fade-in">
                  AI Trip Planner is coming soon!
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`hover:text-[#C85A32] transition-colors ${
                isActive('/about') ? 'text-[#C85A32] font-semibold' : ''
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`hover:text-[#C85A32] transition-colors ${
                isActive('/contact') ? 'text-[#C85A32] font-semibold' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Auth Buttons or Logged In User State */}
          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD5] text-xs font-bold text-[#2C1810]">
                  <User className="w-4 h-4 text-[#C85A32]" />
                  <span>Hi, {currentUser.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:text-[#B04B26] p-2 hover:bg-[#E8DFD5]/30 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="text-sm font-medium text-[#2C1810] hover:text-[#C85A32] px-4 py-2 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium text-white bg-[#C85A32] hover:bg-[#B04B26] px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#2C1810] hover:bg-[#E8DFD5]/40 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-b border-[#E8DFD5] px-4 pt-2 pb-6 space-y-3">
          <Link
            to="/hotels"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C1810] hover:bg-[#E8DFD5]/40"
          >
            Hotels
          </Link>
          <Link
            to="/restaurants"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C1810] hover:bg-[#E8DFD5]/40"
          >
            Restaurants
          </Link>
          <div className="px-3 py-2 flex items-center justify-between text-base font-medium text-[#7C6C63]">
            <span>AI Trip Planner</span>
            <span className="text-xs bg-[#C85A32]/10 text-[#C85A32] font-semibold px-2 py-0.5 rounded-full">
              Coming Soon
            </span>
          </div>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C1810] hover:bg-[#E8DFD5]/40"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C1810] hover:bg-[#E8DFD5]/40"
          >
            Contact
          </Link>
          
          <div className="pt-4 border-t border-[#E8DFD5] flex flex-col gap-2">
            {currentUser ? (
              <div className="space-y-2">
                <div className="px-3 py-2 text-sm font-bold text-[#2C1810]">
                  Logged in as {currentUser.name} ({currentUser.email})
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-red-50 text-red-700 text-sm font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/signin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl border border-[#E8DFD5] text-sm font-medium text-[#2C1810]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-[#C85A32] text-sm font-medium text-white shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
