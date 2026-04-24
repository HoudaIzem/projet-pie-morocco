import { useState } from 'react';
import { Search, MapPin, Calendar, Users, ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const [city, setCity] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();
  const fallbackImage =
    'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop';

  const featuredStays = [
    {
      id: 1,
      title: 'Riad Bahia',
      place: 'Marrakech',
      rating: 4.8,
      price: '1280',
      image:
        'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'RIAD',
    },
    {
      id: 2,
      title: 'Blue Medina House',
      place: 'Chefchaouen',
      rating: 4.9,
      price: '920',
      image:
        'https://images.pexels.com/photos/259950/pexels-photo-259950.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'HOUSE',
    },
    {
      id: 3,
      title: 'Dunes Camp Lodge',
      place: 'Merzouga',
      rating: 4.7,
      price: '760',
      image:
        'https://images.pexels.com/photos/2901218/pexels-photo-2901218.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'LODGE',
    },
    {
      id: 4,
      title: 'Kasbah Ocean View',
      place: 'Essaouira',
      rating: 4.9,
      price: '1100',
      image:
        'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'VILLA',
    },
    {
      id: 5,
      title: 'Dar Medina Fes',
      place: 'Fes',
      rating: 4.8,
      price: '980',
      image:
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'RIAD',
    },
    {
      id: 6,
      title: 'Cap Spartel Loft',
      place: 'Tangier',
      rating: 4.7,
      price: '890',
      image:
        'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1600',
      type: 'LOFT',
    },
  ];

  const testimonials = [
    {
      name: t('traveler_1_name'),
      origin: t('traveler_1_origin'),
      text: t('traveler_1_text'),
    },
    {
      name: t('traveler_2_name'),
      origin: t('traveler_2_origin'),
      text: t('traveler_2_text'),
    },
    {
      name: t('traveler_3_name'),
      origin: t('traveler_3_origin'),
      text: t('traveler_3_text'),
    },
  ];

  const handleSearch = () => {
    if (city.trim()) {
      navigate(`/search?city_id=${encodeURIComponent(city.trim())}`);
    } else {
      navigate('/search');
    }
  };

  const getTypeLabel = (type) => t(`property_type_${type.toLowerCase()}`, { defaultValue: t('property_type_apartment') });

  return (
    <div className="bg-[#f5f6f8] text-slate-900">
      <section className="relative mx-auto overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-95">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2070&auto=format&fit=crop"
            alt="Morocco landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f2546]/80 via-[#1f5e90]/45 to-[#0f2546]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-20 text-center sm:pt-24 sm:pb-36">
          <h1 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {t('home_hero_title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:mt-5 sm:text-base">
            {t('home_hero_desc')}
          </p>

          <div className="mx-auto mt-8 max-w-5xl rounded-2xl bg-white p-2 text-slate-900 shadow-2xl sm:mt-12 sm:p-3">
            <div className="grid gap-2 md:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
              <label className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-start">
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{t('location')}</span>
                <div className="mt-1 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#0f4f82]" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t('any_city_morocco')}
                    className="w-full bg-transparent text-sm font-semibold outline-none"
                  />
                </div>
              </label>
              <label className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-start">
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{t('check_in')}</span>
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#0f4f82]" />
                  <input type="date" className="w-full bg-transparent text-sm font-semibold outline-none" />
                </div>
              </label>
              <label className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-start">
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{t('check_out')}</span>
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#0f4f82]" />
                  <input type="date" className="w-full bg-transparent text-sm font-semibold outline-none" />
                </div>
              </label>
              <label className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-start">
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{t('guests')}</span>
                <div className="mt-1 flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#0f4f82]" />
                  <select className="w-full bg-transparent text-sm font-semibold outline-none">
                    <option>{t('guest_option_1')}</option>
                    <option>{t('guest_option_2')}</option>
                    <option>{t('guest_option_3')}</option>
                  </select>
                </div>
              </label>
              <button
                onClick={handleSearch}
                className="rounded-xl bg-[#a9662f] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#915728] md:py-4"
              >
                <span className="flex items-center justify-center gap-2">
                  <Search className="h-4 w-4" />
                  {t('search_stays')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">{t('curated_selection')}</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">{t('top_rated_morocco')}</h2>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="hidden items-center gap-1 text-sm font-semibold text-slate-700 hover:text-slate-900 sm:inline-flex"
          >
            {t('view_all_properties')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredStays.map((stay) => (
            <article key={stay.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-56">
                <img
                  src={stay.image}
                  alt={stay.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                    e.currentTarget.onerror = null;
                  }}
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#a9662f] px-2 py-1 text-[10px] font-bold text-white">
                  {stay.price} DH {t('price_per_night_short')}
                </span>
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-base font-semibold">{stay.title}</p>
                  <p className="flex items-center gap-1 text-sm font-semibold">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {stay.rating}
                  </p>
                </div>
                <p className="text-sm text-slate-500">{stay.place}</p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                    {getTypeLabel(stay.type)}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">{t('morocco')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#efefeb]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{t('traveler_stories')}</p>
          <h3 className="mx-auto mt-2 max-w-2xl text-center text-xl font-semibold text-slate-800 sm:text-2xl">
            {t('traveler_stories_desc')}
          </h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="mb-3 flex text-amber-500">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-6 text-slate-600">&quot;{item.text}&quot;</p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.origin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f2f57] via-[#123d70] to-[#1b4e84] p-6 text-white shadow-xl sm:p-10">
          <div className="grid gap-6 md:grid-cols-[1.2fr_auto] md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-200">{t('host_property')}</p>
              <h3 className="mt-2 text-xl font-semibold sm:text-3xl">{t('share_home_world')}</h3>
              <p className="mt-3 max-w-2xl text-sm text-slate-200">
                {t('host_property_desc')}
              </p>
            </div>
            <button
              onClick={() => navigate('/register')}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#10345f] transition hover:bg-slate-100"
            >
              {t('list_property')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
