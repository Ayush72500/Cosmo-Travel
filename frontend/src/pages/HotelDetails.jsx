import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, ArrowLeft, Heart, Wifi, Sparkles, Coffee, Dumbbell, Car, Utensils } from 'lucide-react';
import LoadingState from '../components/LoadingState';
import { getHotelById } from '../services/api';

export default function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingNotice, setBookingNotice] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    let isMounted = true;
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const json = await getHotelById(id);
        if (json?.success && json?.data && isMounted) {
          setHotel(json.data);
        }
      } catch (err) {
        console.error('API Error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchHotel();
    return () => { isMounted = false; };
  }, [id]);

  const handleBooking = () => {
    setBookingNotice(true);
  };

  if (loading) {
    return <LoadingState message="Loading stay details from MongoDB Atlas..." />;
  }

  if (!hotel) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
        <p className="text-base font-bold text-[#2C1810]">Hotel not found.</p>
        <Link to="/hotels" className="text-xs font-semibold text-[#C85A32] hover:underline">
          ← Back to Hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back button */}
      <Link
        to="/hotels"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#7C6C63] hover:text-[#C85A32] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Hotels
      </Link>

      {/* GALLERY GRID HEADER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-3xl overflow-hidden shadow-md bg-[#E8DFD5] p-2 border border-[#E8DFD5]">
        <div className="md:col-span-2 relative aspect-[16/10] overflow-hidden rounded-2xl">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#2C1810] hover:text-[#C85A32] shadow transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#C85A32] text-[#C85A32]' : ''}`} />
          </button>
        </div>

        <div className="hidden md:flex flex-col gap-3">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gray-200">
            <img
              src={hotel.images?.[0] || hotel.image}
              alt="Hotel interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gray-200 group cursor-pointer">
            <img
              src={hotel.image}
              alt="Hotel dining"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white font-bold text-sm">
              +12 photos
            </div>
          </div>
        </div>
      </div>

      {/* TITLE & RATING HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DFD5] pb-6">
        <div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#2C1810]">
            {hotel.name}
          </h1>
          <div className="flex items-center gap-4 text-xs text-[#7C6C63] mt-2">
            <span className="flex items-center gap-1 font-semibold text-[#2C1810]">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32]" /> {hotel.city}, India
            </span>
            <span className="flex items-center gap-1 font-bold text-[#2C1810]">
              <Star className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]" /> {hotel.rating}
              <span className="font-normal text-[#7C6C63]">({hotel.reviews} reviews)</span>
            </span>
            <span className="text-[10px] bg-[#2D5A4C]/10 text-[#2D5A4C] font-semibold px-2.5 py-0.5 rounded-full">
              Live MongoDB Atlas Record
            </span>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex items-center gap-6 border-b border-[#E8DFD5] text-xs font-semibold text-[#7C6C63] overflow-x-auto pb-2">
        {['Overview', 'Rooms', 'Amenities', 'Reviews', 'Location'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'text-[#C85A32] border-b-2 border-[#C85A32] font-bold'
                : 'hover:text-[#2C1810]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-xs space-y-4">
            <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
              About {hotel.name}
            </h3>
            <p className="text-[#5C4D46] text-sm leading-relaxed">
              {hotel.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-xs space-y-4">
            <h3 className="font-serif-heading text-lg font-bold text-[#2C1810]">
              Property Highlights
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Wifi className="w-4 h-4 text-[#C85A32]" /> Free High-Speed WiFi
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Sparkles className="w-4 h-4 text-[#C85A32]" /> Luxury Spa
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Utensils className="w-4 h-4 text-[#C85A32]" /> Fine Dining
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Dumbbell className="w-4 h-4 text-[#C85A32]" /> Fitness Center
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Car className="w-4 h-4 text-[#C85A32]" /> Valet Parking
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5] text-xs font-semibold text-[#2C1810]">
                <Coffee className="w-4 h-4 text-[#C85A32]" /> Gourmet Breakfast
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 border border-[#E8DFD5] shadow-md sticky top-28 space-y-6">
            <div className="border-b border-[#F2ECE4] pb-4">
              <span className="text-xs text-[#7C6C63] block">Starting price</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold text-[#C85A32]">
                  ₹{hotel.price ? hotel.price.toLocaleString('en-IN') : '8,500'}
                </span>
                <span className="text-xs text-[#7C6C63]"> / night</span>
              </div>
            </div>

            <button
              onClick={handleBooking}
              className="w-full bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3 px-4 rounded-xl shadow transition-all text-sm text-center block"
            >
              Continue to Booking →
            </button>

            {bookingNotice && (
              <div className="p-3 bg-[#FAF6F0] border border-[#C85A32]/30 rounded-xl text-center space-y-1 animate-fade-in">
                <p className="text-xs font-bold text-[#C85A32]">
                  Booking will be available soon.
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
