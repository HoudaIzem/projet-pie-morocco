import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function PropertyCard({ property }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const title = property.title?.[lang] || property.title?.en;
  const cityName = property.city?.name?.[lang] || property.city?.name?.en;
  const mainImage = property.images?.[0]?.path || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop';
  const typeKey = `property_type_${String(property.type || '').toLowerCase()}`;
  const translatedType = t(typeKey, { defaultValue: t('property_type_apartment') });

  return (
    <Link
      to={`/property/${property.id}`}
      className="group block overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={title}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop';
            e.target.onerror = null;
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-slate-900 shadow-sm">
          {translatedType}
        </div>
        <div className="absolute right-5 top-5 rounded-full bg-white/95 px-4 py-2 text-sm font-black text-slate-900 shadow-sm">
          {property.price_per_night} DH
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-slate-500 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em]">{cityName}</span>
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-primary-600 transition-colors">
          {title}
        </h3>

        <div className="mb-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{property.rooms} {t('rooms')}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{property.bathrooms} {t('bathrooms')}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{translatedType}</span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-5">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">{t('price_per_night')}</p>
            <p className="text-lg font-black text-slate-900">{property.price_per_night} DH</p>
          </div>
          <div className="flex items-center gap-2 text-slate-900">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="font-bold">4.9</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
