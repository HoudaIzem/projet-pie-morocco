import { useState, useEffect } from 'react';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';
import { Search as SearchIcon, MapPin, Filter, Loader2, Home as HomeIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Search() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [properties, setProperties] = useState([]);
  const [cities, setCities] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city_id: new URLSearchParams(window.location.search).get('city_id') || '',
    type: '',
    min_price: '',
    max_price: '',
    amenities: [],
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const queryParams = { ...filters };
      if (queryParams.amenities.length > 0) {
        queryParams.amenities = queryParams.amenities.join(',');
      }
      const params = Object.fromEntries(Object.entries(queryParams).filter(([_, v]) => v !== '' && (Array.isArray(v) ? v.length > 0 : true)));
      const res = await api.get('/properties', { params });
      setProperties(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.all([
      api.get('/cities'),
      api.get('/amenities')
    ]).then(([cityRes, amenityRes]) => {
      // Handle both {data: []} and [] formats
      const cityData = cityRes.data.data || cityRes.data || [];
      const amenityData = amenityRes.data.data || amenityRes.data || [];
      
      setCities(cityData.length > 0 ? cityData : [
        {id: 1, name: {en: 'Marrakech', ar: 'مراكش', fr: 'Marrakech'}, slug: 'marrakech'},
        {id: 2, name: {en: 'Casablanca', ar: 'الدار البيضاء', fr: 'Casablanca'}, slug: 'casablanca'},
        {id: 3, name: {en: 'Agadir', ar: 'أكادير', fr: 'Agadir'}, slug: 'agadir'}
      ]);

      setAmenities(amenityData.length > 0 ? amenityData : [
        {id: 1, name: {en: 'WiFi', ar: 'واي فاي', fr: 'WiFi'}},
        {id: 2, name: {en: 'Pool', ar: 'مسبح', fr: 'Piscine'}},
        {id: 3, name: {en: 'AC', ar: 'تكييف', fr: 'Climatisation'}}
      ]);
      
      const urlParams = new URLSearchParams(window.location.search);
      const cityFromUrl = urlParams.get('city_id');
      
      if (cityFromUrl) {
        // Find by ID, Slug or Name (in any language)
        const foundCity = cityData.find(c => 
          c.id.toString() === cityFromUrl ||
          c.slug?.toLowerCase() === cityFromUrl.toLowerCase() || 
          Object.values(c.name || {}).some(n => n.toLowerCase() === cityFromUrl.toLowerCase())
        );
        
        if (foundCity && filters.city_id !== foundCity.id.toString()) {
          setFilters(prev => ({ ...prev, city_id: foundCity.id.toString() }));
        }
      }
    }).catch(() => {
      // Set fallbacks on error to keep UI functional
      setCities([
        {id: 1, name: {en: 'Marrakech', ar: 'مراكش', fr: 'Marrakech'}, slug: 'marrakech'},
        {id: 2, name: {en: 'Casablanca', ar: 'الدار البيضاء', fr: 'Casablanca'}, slug: 'casablanca'},
        {id: 3, name: {en: 'Agadir', ar: 'أكادير', fr: 'Agadir'}, slug: 'agadir'}
      ]);
    });
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [filters.city_id]); // Trigger search when city_id is resolved or changed

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-80 space-y-8">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <Filter className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl font-black">{t('filters')}</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('location')}</label>
                <select 
                  className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 font-bold"
                  value={filters.city_id}
                  onChange={(e) => setFilters({...filters, city_id: e.target.value})}
                >
                  <option value="">{t('all_cities')}</option>
                  {cities.map(city => (
                    <option key={city.id} value={city.id}>{city.name[lang] || city.name.en}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('all_types')}</label>
                <select 
                  className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 font-bold"
                  value={filters.type}
                  onChange={(e) => setFilters({...filters, type: e.target.value})}
                >
                  <option value="">{t('all_types')}</option>
                  <option value="riad">{t('riad')}</option>
                  <option value="villa">{t('villa')}</option>
                  <option value="apartment">{t('apartment')}</option>
                  <option value="house">{t('house')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('price_range')}</label>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 font-bold text-sm"
                    value={filters.min_price}
                    onChange={(e) => setFilters({...filters, min_price: e.target.value})}
                  />
                  <input 
                    type="number" 
                    placeholder="Max" 
                    className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-500 font-bold text-sm"
                    value={filters.max_price}
                    onChange={(e) => setFilters({...filters, max_price: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4">{t('amenities')}</label>
                <div className="grid grid-cols-1 gap-3">
                  {amenities.map(amenity => (
                    <label key={amenity.id} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded-lg border-gray-200 text-primary-600 focus:ring-primary-500"
                        checked={filters.amenities.includes(amenity.id)}
                        onChange={(e) => {
                          const newAmenities = e.target.checked 
                            ? [...filters.amenities, amenity.id]
                            : filters.amenities.filter(id => id !== amenity.id);
                          setFilters({...filters, amenities: newAmenities});
                        }}
                      />
                      <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
                        {amenity.name[lang] || amenity.name.en}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button 
                onClick={fetchProperties}
                className="w-full bg-primary-600 text-white py-4 rounded-2xl font-black hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20"
              >
                {t('apply_filters')}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-10">
            <h1 className="text-4xl font-black text-gray-900 mb-2">{t('explore')}</h1>
            <p className="text-gray-500 font-medium">{t('properties_count', { count: properties.length })}</p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
              <p className="text-gray-500 font-bold">{t('search')}...</p>
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[2.5rem] p-16 text-center border border-dashed border-gray-200">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <HomeIcon className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">{t('no_properties')}</h3>
              <p className="text-gray-500 max-w-sm mx-auto font-medium">{t('clear_filters')}</p>
              <button 
                onClick={() => {
                  setFilters({ city_id: '', type: '', min_price: '', max_price: '', amenities: [] });
                  fetchProperties();
                }}
                className="mt-8 text-primary-600 font-black hover:underline"
              >
                {t('clear_filters')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
