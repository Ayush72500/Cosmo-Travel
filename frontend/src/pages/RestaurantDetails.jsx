import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, ArrowLeft, Heart, Utensils, Clock } from 'lucide-react';
import LoadingState from '../components/LoadingState';
import { getRestaurantById } from '../services/api';

export default function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reservationNotice, setReservationNotice] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchRestaurant = async () => {
      try {
        setLoading(true);
        const json = await getRestaurantById(id);
        if (json?.success && json?.data && isMounted) {
          setRestaurant(json.data);
        }
      } catch (err) {
        console.error('API Error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRestaurant();
    return () => { isMounted = false; };
  }, [id]);

  const handleReservation = () => {
    setReservationNotice(true);
  };

  if (loading) {
    return <LoadingState message="Loading dining details from MongoDB Atlas..." />;
  }

  if (!restaurant) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <p className="text-base font-bold text-[#2C1810]">Restaurant not found.</p>
        <Link to="/restaurants" className="text-xs font-semibold text-[#C85A32] hover:underline">
          ← Back to Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back button */}
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#7C6C63] hover:text-[#C85A32] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Restaurants
      </Link>

      {/* Hero Image Header */}
      <div className="relative rounded-3xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-[#E8DFD5] border border-[#E8DFD5] shadow-md">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/75 via-transparent to-transparent" />
        
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#2C1810] hover:text-[#C85A32] shadow transition-colors"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#C85A32] text-[#C85A32]' : ''}`} />
        </button>

        <div className="absolute bottom-6 left-6 text-white space-y-1">
          <span className="text-xs uppercase tracking-widest bg-[#C85A32] px-3 py-1 rounded-md font-semibold inline-flex items-center gap-1.5">
            <Utensils className="w-3 h-3" /> {restaurant.cuisine || 'Fine Dining'}
          </span>
          <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow">
            {restaurant.name}
          </h1>
        </div>
      </div>

      {/* Grid details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2ECE4] pb-4">
              <div className="flex items-center gap-2 text-sm text-[#7C6C63]">
                <MapPin className="w-4 h-4 text-[#C85A32]" />
                <span className="font-semibold text-[#2C1810]">{restaurant.city}, India</span>
              </div>
              <div className="flex items-center gap-1 font-bold text-[#2C1810] bg-[#FAF6F0] px-3 py-1.5 rounded-xl border border-[#E8DFD5]">
                <Star className="w-4 h-4 fill-[#C59B27] text-[#C59B27]" />
                <span>{restaurant.rating}</span>
                <span className="text-xs font-normal text-[#7C6C63]">({restaurant.reviews} reviews)</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif-heading text-xl font-bold text-[#2C1810] mb-2">
                Culinary Experience
              </h3>
              <p className="text-[#5C4D46] text-sm leading-relaxed">
                {restaurant.description}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-sm space-y-4">
            <h3 className="font-serif-heading text-xl font-bold text-[#2C1810] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C85A32]" /> Dining Hours & Info
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8DFD5]">
                <span className="text-xs text-[#7C6C63] font-semibold block uppercase">Opening Hours</span>
                <span className="text-sm font-bold text-[#2C1810] mt-1 block">
                  {restaurant.openingHours || '12:00 PM - 11:30 PM'}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8DFD5]">
                <span className="text-xs text-[#7C6C63] font-semibold block uppercase">Dress Code</span>
                <span className="text-sm font-bold text-[#2C1810] mt-1 block">
                  Smart Casual / Festive Formal
                </span>
              </div>
            </div>
          </div>

        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-md sticky top-28 space-y-6">
            <div className="border-b border-[#F2ECE4] pb-4">
              <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
                Reserve a Table
              </h3>
              <p className="text-xs text-[#7C6C63] mt-1">
                Book your dining spot at {restaurant.name}.
              </p>
            </div>

            <button
              onClick={handleReservation}
              className="w-full bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all text-sm text-center block"
            >
              Reserve a Table
            </button>

            {reservationNotice && (
              <div className="p-3.5 bg-[#FAF6F0] border border-[#C85A32]/30 rounded-xl text-center space-y-1 animate-fade-in">
                <p className="text-xs font-bold text-[#C85A32]">
                  Reservations will be available soon.
                </p>
                <p className="text-[11px] text-[#7C6C63]">
                  Frontend prototype placeholder.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
