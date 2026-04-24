import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { MapPin, Bed, Bath, Star, Calendar, Shield, Info, Loader2, ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function PropertyDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    api.get(`/properties/${id}`)
      .then(res => setProperty(res.data.data))
      .catch(() => navigate('/search'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
    </div>
  );

  const title = property.title?.[lang] || property.title?.en;
  const description = property.description?.[lang] || property.description?.en;
  const cityName = property.city?.name?.[lang] || property.city?.name?.en;

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 font-bold mb-8 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
          {t('back_results')}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative rounded-[3rem] overflow-hidden bg-white shadow-xl aspect-[16/9]">
              <img 
                src={property.images?.[activeImage]?.path || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop'} 
                className="w-full h-full object-cover"
                alt={title}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop';
                  e.target.onerror = null;
                }}
              />
              {property.images?.length > 1 && (
                <>
                  <button 
                    onClick={() => setActiveImage(prev => prev === 0 ? property.images.length - 1 : prev - 1)}
                    className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg hover:bg-primary-600 hover:text-white transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => setActiveImage(prev => prev === property.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg hover:bg-primary-600 hover:text-white transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="flex items-center gap-2 text-primary-600 mb-4">
                    <MapPin className="w-5 h-5" />
                    <span className="text-sm font-black uppercase tracking-widest">{cityName}</span>
                  </div>
                  <h1 className="text-4xl font-black text-gray-900 mb-4">{title}</h1>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-gray-500 font-bold">
                      <Bed className="w-5 h-5" /> {property.rooms} {t('rooms')}
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 font-bold">
                      <Bath className="w-5 h-5" /> {property.bathrooms} {t('bathrooms')}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="text-xl font-black">4.9</span>
                  </div>
                  <p className="text-gray-400 font-bold text-sm">{t('reviews_count', { count: 124 })}</p>
                </div>
              </div>

              <div className="h-px bg-gray-100 mb-8" />

              <h2 className="text-2xl font-black mb-6">{t('description')}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                {description}
              </p>

              <h2 className="text-2xl font-black mb-6">{t('amenities')}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {property.amenities?.map(amenity => (
                  <div key={amenity.id} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <Shield className="w-6 h-6 text-primary-600" />
                    <span className="font-bold text-gray-700">{amenity.name[lang] || amenity.name.en}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-primary-900/10 border border-primary-50 sticky top-24">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <span className="text-4xl font-black text-primary-600">{property.price_per_night} DH</span>
                  <span className="text-gray-400 font-bold ml-2">/{t('price_per_night')}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">{t('check_in')}</label>
                  <input type="date" className="w-full bg-transparent border-none p-0 focus:ring-0 font-black text-gray-900" />
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">{t('check_out')}</label>
                  <input type="date" className="w-full bg-transparent border-none p-0 focus:ring-0 font-black text-gray-900" />
                </div>
              </div>

              <div className="flex justify-between items-center mb-10">
                <span className="text-gray-500 font-bold">{t('total_price')}</span>
                <span className="text-2xl font-black text-gray-900">0 DH</span>
              </div>

              <button className="w-full bg-primary-600 text-white py-5 rounded-[2rem] font-black text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/20 active:scale-95">
                {t('confirm_booking')}
              </button>

              <div className="mt-8 flex items-center gap-3 p-4 bg-primary-50 rounded-2xl text-primary-600">
                <Info className="w-5 h-5 flex-shrink-0" />
                <p className="text-xs font-bold leading-relaxed">{t('booking_note')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
