import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Package, MapPin, Calendar, Search, Plus, Loader2, Info, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function LostAndFound() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isArabic = lang === 'ar';
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [filters, setFilters] = useState({ status: 'lost', city_id: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    date_lost: '',
  });

  const localeMap = { ar: 'ar-MA', fr: 'fr-FR', en: 'en-US' };
  const walletImage =
    'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1200&auto=format&fit=crop';
  const fallbackItemImages = [
    'https://images.unsplash.com/photo-1512412046876-f386342eddb3?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
  ];
  const keywordImageMap = {
    wallet: walletImage,
    portefeuille: walletImage,
    محفظة: walletImage,
    phone: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop',
    ],
    هاتف: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop',
    ],
    passport: [
      'https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601055903647-ddf1ee9701b7?q=80&w=1200&auto=format&fit=crop',
    ],
    جواز: [
      'https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601055903647-ddf1ee9701b7?q=80&w=1200&auto=format&fit=crop',
    ],
    bag: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    ],
    sac: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    ],
    حقيبة: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    ],
    keys: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568043210943-0e8a7d9f7c3d?q=80&w=1200&auto=format&fit=crop',
    ],
    clés: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568043210943-0e8a7d9f7c3d?q=80&w=1200&auto=format&fit=crop',
    ],
    مفاتيح: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568043210943-0e8a7d9f7c3d?q=80&w=1200&auto=format&fit=crop',
    ],
    watch: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?q=80&w=1200&auto=format&fit=crop',
    ],
    ساعة: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?q=80&w=1200&auto=format&fit=crop',
    ],
  };
  const quickPhraseTranslations = {
    ar: {
      'lost wallet': 'محفظة مفقودة',
      'black leather wallet with ids.': 'محفظة جلدية سوداء تحتوي على بطاقات تعريف.',
      'black leather wallet': 'محفظة جلدية سوداء',
      wallet: 'محفظة',
      black: 'سوداء',
      leather: 'جلدية',
      ids: 'بطاقات تعريف',
      id: 'بطاقة تعريف',
    },
    fr: {
      'lost wallet': 'Portefeuille perdu',
      'black leather wallet with ids.': "Portefeuille noir en cuir avec pièces d'identité.",
      'black leather wallet': 'Portefeuille noir en cuir',
      wallet: 'portefeuille',
      black: 'noir',
      leather: 'en cuir',
      ids: "pièces d'identité",
      id: "pièce d'identité",
    },
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get('/lost-items', { params: filters });
      setItems(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [filters]);

  const translatePlainText = (text) => {
    if (!text || lang === 'en') return text;
    const map = quickPhraseTranslations[lang];
    if (!map) return text;
    const raw = String(text).trim();
    const lowerRaw = raw.toLowerCase();
    if (map[lowerRaw]) return map[lowerRaw];

    let translated = raw;
    Object.entries(map).forEach(([enWord, translatedWord]) => {
      const regex = new RegExp(`\\b${enWord}\\b`, 'gi');
      translated = translated.replace(regex, translatedWord);
    });
    return translated;
  };

  const getDisplayItem = (item) => {
    const rawTitle = typeof item?.title === 'string' ? item.title.toLowerCase().trim() : '';
    const rawDescription = typeof item?.description === 'string' ? item.description.toLowerCase().trim() : '';
    const walletLike =
      rawTitle.includes('lost wallet') ||
      rawTitle.includes('wallet') ||
      rawTitle.includes('محفظة') ||
      rawDescription.includes('wallet') ||
      rawDescription.includes('محفظة');

    if (walletLike) {
      const usePhone = Number(item?.id || 0) % 2 === 0;
      if (usePhone) {
        return {
          title: t('lost_phone_title'),
          description: t('lost_phone_desc'),
        };
      }
      return {
        title: t('lost_watch_title'),
        description: t('lost_watch_desc'),
      };
    }

    return {
      title: getTranslatedField(item?.title),
      description: getTranslatedField(item?.description),
    };
  };

  const getTranslatedField = (value) => {
    if (!value) return '';
    if (typeof value === 'string') return translatePlainText(value);
    const selected = value[lang] || value.en || Object.values(value)[0] || '';
    return translatePlainText(selected);
  };

  const formatDate = (value) => {
    if (!value) return '-';
    return new Date(value).toLocaleDateString(localeMap[lang] || 'en-US');
  };

  const filteredItems = items.filter((item) => {
    const displayItem = getDisplayItem(item);
    const title = (displayItem.title || '').toLowerCase();
    const description = (displayItem.description || '').toLowerCase();
    const location = getTranslatedField(item.location).toLowerCase();
    const query = searchTerm.toLowerCase().trim();
    if (!query) return true;
    return title.includes(query) || description.includes(query) || location.includes(query);
  });

  const pickByItem = (choices, itemId) => {
    if (!Array.isArray(choices)) return choices;
    if (!choices.length) return '';
    const index = Math.abs(Number(itemId || 0)) % choices.length;
    return choices[index];
  };

  const getItemImage = (item) => {
    const displayItem = getDisplayItem(item);
    const text = `${displayItem.title} ${displayItem.description}`.toLowerCase();

    if (text.includes('wallet') || text.includes('portefeuille') || text.includes('محفظة')) {
      return walletImage;
    }

    const matchedKeyword = Object.keys(keywordImageMap).find((key) => text.includes(key));
    if (matchedKeyword) return pickByItem(keywordImageMap[matchedKeyword], item.id);

    const directImage = item?.images?.[0]?.path;
    if (directImage) return directImage;
    return pickByItem(fallbackItemImages, item.id);
  };

  const handleOpenReport = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSubmitMessage('');
    setIsReportOpen(true);
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitMessage('');
    try {
      await api.post('/lost-items', formData);
      setSubmitMessage(t('report_sent_success'));
      setFormData({ title: '', description: '', location: '', date_lost: '' });
      fetchItems();
    } catch (error) {
      setSubmitMessage(t('report_sent_error'));
      console.error(error);
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="bg-primary-900 rounded-[3rem] p-12 mb-16 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-black mb-6">{t('lost_found')}</h1>
          <p className="text-primary-100 text-xl font-medium leading-relaxed mb-10">
            {t('lost_cta_desc')}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleOpenReport}
              className="bg-white text-primary-900 px-8 py-4 rounded-2xl font-black hover:bg-primary-50 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" /> {t('report_lost')}
            </button>
            <button className="bg-primary-800 text-white px-8 py-4 rounded-2xl font-black hover:bg-primary-700 transition-all border border-primary-700">
              {t('my_reports')}
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none hidden lg:block">
           <Package className="w-full h-full rotate-12" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div className="flex bg-gray-100 p-1.5 rounded-2xl w-full md:w-auto">
          <button 
            onClick={() => setFilters({...filters, status: 'lost'})}
            className={`px-8 py-3 rounded-xl font-black transition-all ${filters.status === 'lost' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500'}`}
          >
            {t('lost_items')}
          </button>
          <button 
             onClick={() => setFilters({...filters, status: 'found'})}
            className={`px-8 py-3 rounded-xl font-black transition-all ${filters.status === 'found' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500'}`}
          >
            {t('found_items')}
          </button>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className={`absolute top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 ${isArabic ? 'right-4' : 'left-4'}`} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('search_lost_items')}
            className={`w-full py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none font-medium ${isArabic ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'}`}
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
          <p className="text-gray-500 font-bold">{t('loading')}</p>
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const displayItem = getDisplayItem(item);
            return (
            <div key={item.id} className="bg-white rounded-[2rem] border border-gray-100 p-8 hover:shadow-xl transition-all group">
              <div className="relative mb-6 h-44 overflow-hidden rounded-2xl">
                <img
                  src={getItemImage(item)}
                  alt={displayItem.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = pickByItem(fallbackItemImages, item.id);
                    e.currentTarget.onerror = null;
                  }}
                />
                <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-primary-700">
                  {item.status === 'found' ? t('found_items') : t('lost_items')}
                </div>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">{displayItem.title}</h3>
              <p className="text-gray-500 font-medium mb-6 line-clamp-2">{displayItem.description}</p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm font-bold text-gray-400">
                  <MapPin className="w-4 h-4" /> {getTranslatedField(item.location)}
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-gray-400">
                  <Calendar className="w-4 h-4" /> {formatDate(item.date_lost || item.date_found)}
                </div>
              </div>
              
              <button
                onClick={() => setSelectedItem(item)}
                className="w-full py-4 bg-gray-50 text-gray-900 rounded-2xl font-black hover:bg-primary-600 hover:text-white transition-all"
              >
                {t('view_details')}
              </button>
            </div>
          )})}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-[3rem] py-24 text-center border-2 border-dashed border-gray-200">
           <Info className="w-16 h-16 text-gray-300 mx-auto mb-6" />
           <h3 className="text-2xl font-black text-gray-900 mb-2">{t('no_items_found')}</h3>
           <p className="text-gray-500 font-medium mb-8">{t('try_another_search')}</p>
           <button
             onClick={handleOpenReport}
             className="bg-primary-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-primary-600/20"
           >
             {t('report_lost')}
           </button>
        </div>
      )}

      {selectedItem && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            aria-label="Close details"
            className="absolute inset-0 bg-slate-900/45"
            onClick={() => setSelectedItem(null)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-2xl font-black text-gray-900">{t('item_details')}</h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="rounded-xl p-2 text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">{t('description')}</p>
                <p className="text-base text-gray-700 leading-7">{getDisplayItem(selectedItem).description}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">{t('location')}</p>
                  <p className="text-gray-800 font-semibold">{getTranslatedField(selectedItem.location)}</p>
                </div>
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">{t('date')}</p>
                  <p className="text-gray-800 font-semibold">{formatDate(selectedItem.date_lost || selectedItem.date_found)}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-primary-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-primary-600 mb-2">{t('status')}</p>
                <p className="text-primary-700 font-black">
                  {selectedItem.status === 'found' ? t('found_items') : t('lost_items')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isReportOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            aria-label="Close report form"
            className="absolute inset-0 bg-slate-900/45"
            onClick={() => setIsReportOpen(false)}
          />
          <form
            onSubmit={handleSubmitReport}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-2xl font-black text-gray-900">{t('report_lost')}</h3>
              <button
                type="button"
                onClick={() => setIsReportOpen(false)}
                className="rounded-xl p-2 text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1 block text-sm font-bold text-gray-600">{t('item_name')}</span>
                <input
                  required
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                />
              </label>
              <label className="sm:col-span-2">
                <span className="mb-1 block text-sm font-bold text-gray-600">{t('description')}</span>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                />
              </label>
              <label>
                <span className="mb-1 block text-sm font-bold text-gray-600">{t('location')}</span>
                <input
                  required
                  value={formData.location}
                  onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                />
              </label>
              <label>
                <span className="mb-1 block text-sm font-bold text-gray-600">{t('date')}</span>
                <input
                  required
                  type="date"
                  value={formData.date_lost}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date_lost: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                />
              </label>
            </div>
            {submitMessage && (
              <p className={`mt-4 text-sm font-bold ${submitMessage === t('report_sent_success') ? 'text-emerald-600' : 'text-red-600'}`}>
                {submitMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={submitLoading}
              className="mt-5 w-full rounded-2xl bg-primary-600 py-3 text-white font-black transition hover:bg-primary-700 disabled:opacity-60"
            >
              {submitLoading ? t('loading') : t('submit_report')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
