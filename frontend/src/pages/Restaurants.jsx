import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ArrowRight, MapPin } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { getRestaurants } from '../services/api';

export default function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search input state - Destination ONLY
  const destinationParam = searchParams.get('destination') || searchParams.get('city') || '';
  const [destinationQuery, setDestinationQuery] = useState(destinationParam);

  // Sidebar Filter state
  const [cuisineFilter, setCuisineFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');

  useEffect(() => {
    setDestinationQuery(destinationParam);
  }, [destinationParam]);

  // Fetch restaurants dynamically from MongoDB Atlas backend API
  useEffect(() => {
    let isMounted = true;
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const json = await getRestaurants(destinationParam);
        if (json?.success && isMounted) {
          setRestaurantsList(json.data);
        }
      } catch (err) {
        console.error('API Error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRestaurants();
    return () => { isMounted = false; };
  }, [destinationParam]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destinationQuery) params.append('destination', destinationQuery);
    setSearchParams(params);
  };

  const handleClearSearch = () => {
    setDestinationQuery('');
    setCuisineFilter('all');
    setRatingFilter('all');
    setSearchParams({});
  };

  const filteredRestaurants = useMemo(() => {
    let list = restaurantsList.filter((r) => {
      let matchesCuisineSidebar = true;
      if (cuisineFilter !== 'all' && r.cuisine) {
        matchesCuisineSidebar = r.cuisine.toLowerCase().includes(cuisineFilter.toLowerCase());
      }

      let matchesRating = true;
      if (ratingFilter === '4.8+') matchesRating = r.rating >= 4.8;

      return matchesCuisineSidebar && matchesRating;
    });

    if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [restaurantsList, cuisineFilter, ratingFilter, sortBy]);

  return (
    <div className="pb-16 space-y-8">
      
      {/* HEADER BANNER */}
      <div className="relative bg-[#2C1810] text-white pt-10 pb-16 px-4 border-b border-[#3D261C]">
        <div className="max-w-6xl mx-auto text-center space-y-3 mb-6">
          <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold">
            Find your next favorite table
          </h1>
          <p className="text-sm sm:text-base text-[#D5C7B8] max-w-xl mx-auto">
            Explore the best restaurants and dining experiences across India.
          </p>
        </div>

        {/* TOP SEARCH BAR - Destination ONLY */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-4 border border-[#E8DFD5] shadow-lg text-[#2C1810]">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
              <div className="flex-1 space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C85A32]" /> Destination
                </label>
                <input
                  type="text"
                  placeholder="Where to? (e.g. Patna, Delhi, Vadodara...)"
                  value={destinationQuery}
                  onChange={(e) => setDestinationQuery(e.target.value)}
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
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
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER WITH SIDEBAR FILTERS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* SIDEBAR FILTERS */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-5 border border-[#E8DFD5] shadow-xs space-y-5">
              
              <div className="flex items-center justify-between border-b border-[#F2ECE4] pb-3">
                <h3 className="font-bold text-[#2C1810] text-sm flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#C85A32]" /> Filters
                </h3>
                <button
                  onClick={handleClearSearch}
                  className="text-xs text-[#C85A32] font-semibold hover:underline"
                >
                  Clear All
                </button>
              </div>

              {/* Cuisine Sidebar Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#7C6C63]">
                  Cuisine
                </label>
                <div className="space-y-1.5 text-xs text-[#2C1810]">
                  {['all', 'North Indian', 'South Indian', 'Mughlai', 'Coastal'].map((item) => (
                    <label key={item} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="cuisine"
                        checked={cuisineFilter === item}
                        onChange={() => setCuisineFilter(item)}
                        className="text-[#C85A32] focus:ring-[#C85A32]"
                      />
                      <span className="capitalize">{item === 'all' ? 'All Cuisines' : item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-2 pt-2 border-t border-[#F2ECE4]">
                <label className="text-xs font-bold uppercase tracking-wider text-[#7C6C63]">
                  Rating
                </label>
                <div className="space-y-1.5 text-xs text-[#2C1810]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={ratingFilter === 'all'}
                      onChange={() => setRatingFilter('all')}
                      className="text-[#C85A32] focus:ring-[#C85A32]"
                    />
                    <span>All Ratings</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={ratingFilter === '4.8+'}
                      onChange={() => setRatingFilter('4.8+')}
                      className="text-[#C85A32] focus:ring-[#C85A32]"
                    />
                    <span>⭐ 4.8 & above</span>
                  </label>
                </div>
              </div>

            </div>
          </div>

          {/* MAIN RESULTS GRID */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Bar */}
            <div className="flex items-center justify-between bg-white px-5 py-3 rounded-2xl border border-[#E8DFD5] shadow-xs text-xs">
              <span className="font-bold text-[#2C1810] flex items-center gap-2">
                <span>{filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'restaurant' : 'restaurants'} found {destinationParam ? `in ${destinationParam}` : ''}</span>
                <span className="text-[10px] bg-[#2D5A4C]/10 text-[#2D5A4C] font-semibold px-2 py-0.5 rounded-full">
                  Live MongoDB Atlas
                </span>
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[#7C6C63]">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FAF6F0] border border-[#E8DFD5] rounded-lg px-2.5 py-1.5 font-semibold text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>

            {/* Grid display or Loader */}
            {loading ? (
              <LoadingState message="Fetching dining tables from MongoDB Atlas..." />
            ) : filteredRestaurants.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant._id} restaurant={restaurant} />
                ))}
              </div>
            ) : (
              <ErrorState
                title="No restaurants found in this city."
                message="Try searching for cities like Patna, Vadodara, Delhi, Bengaluru, Hyderabad, Chennai, Mumbai, Goa, Jaipur, etc."
                onClear={handleClearSearch}
              />
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
