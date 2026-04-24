import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { User, Mail, Lock, Phone, MapPin, Building, Loader2, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Register() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
    city_id: '',
    role: 'user'
  });
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/cities').then(res => {
      const cityData = res.data.data || res.data || [];
      setCities(cityData);
    }).catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 p-8 md:p-12 border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gray-900 mb-3">{t('create_account')}</h1>
          <p className="text-gray-500 font-bold">{t('join_us')}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3 font-bold">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-black text-gray-700 mb-3 ml-1">{t('account_type')}</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({...formData, role: 'user'})}
                className={`py-5 rounded-2xl font-black transition-all border-2 ${formData.role === 'user' ? 'border-primary-600 bg-primary-50 text-primary-600 shadow-lg shadow-primary-600/10' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
              >
                {t('traveler')}
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, role: 'owner'})}
                className={`py-5 rounded-2xl font-black transition-all border-2 ${formData.role === 'owner' ? 'border-primary-600 bg-primary-50 text-primary-600 shadow-lg shadow-primary-600/10' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
              >
                {t('property_owner')}
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('full_name')}</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('full_name')}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold bg-white text-gray-900"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('email_address')}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold bg-white text-gray-900"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('phone_number')}</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="+212 6XX XX XX XX"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold bg-white text-gray-900"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('password')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold bg-white text-gray-900"
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('confirm_password')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold bg-white text-gray-900"
                required
                value={formData.password_confirmation}
                onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-black text-gray-700 mb-2 ml-1">{t('location')}</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-primary-600 focus:ring-0 outline-none transition-all font-bold appearance-none bg-white text-gray-900"
                required
                value={formData.city_id}
                onChange={(e) => setFormData({...formData, city_id: e.target.value})}
              >
                <option value="">{t('all_cities')}</option>
                {cities.map(city => (
                  <option key={city.id} value={city.id}>{city.name[lang] || city.name.en}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-5 rounded-[2rem] font-black text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/30 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : t('register')}
            </button>
          </div>
        </form>

        <p className="text-center mt-8 text-gray-500 font-bold">
          {t('already_have_account')} <Link to="/login" className="text-primary-600 font-black hover:underline">{t('login_now')}</Link>
        </p>
      </div>
    </div>
  );
}
