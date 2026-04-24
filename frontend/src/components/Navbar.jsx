import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, User, LogOut, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { i18n, t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-3xl font-black tracking-tighter text-primary-600 group-hover:text-primary-700 transition-colors">MoroccoStay</span>
        </Link>

        {/* Desktop Menu */}
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-primary-600 font-bold transition-colors">{t('home')}</Link>
          <Link to="/search" className="text-gray-600 hover:text-primary-600 font-bold flex items-center gap-2 transition-colors">
            <Search className="w-4 h-4" /> {t('explore')}
          </Link>
          <Link to="/lost-found" className="text-gray-600 hover:text-primary-600 font-bold transition-colors">{t('lost_found')}</Link>
          
          <div className="h-6 w-px bg-gray-200"></div>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
            <button onClick={() => changeLanguage('en')} className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${i18n.language === 'en' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t('english')}</button>
            <button onClick={() => changeLanguage('fr')} className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${i18n.language === 'fr' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t('french')}</button>
            <button onClick={() => changeLanguage('ar')} className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${i18n.language === 'ar' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t('arabic')}</button>
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="flex items-center gap-2 bg-primary-50 text-primary-700 px-5 py-2.5 rounded-full hover:bg-primary-100 transition-all font-bold">
                <User className="w-4 h-4" />
                <span>{user.name}</span>
              </Link>
              <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors p-2">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-600 font-bold hover:text-primary-600">{t('login')}</Link>
              <Link to="/register" className="bg-primary-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/20">
                {t('register')}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden rounded-xl p-2 text-gray-900 hover:bg-gray-100" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-[1px]"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 mt-20 h-[calc(100dvh-5rem)] w-full max-w-sm overflow-y-auto rounded-tl-3xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Menu</p>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-5">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-xl font-black text-gray-900 border-b pb-3">{t('home')}</Link>
            <Link to="/search" onClick={() => setIsMenuOpen(false)} className="text-xl font-black text-gray-900 border-b pb-3">{t('explore')}</Link>
            <Link to="/lost-found" onClick={() => setIsMenuOpen(false)} className="text-xl font-black text-gray-900 border-b pb-3">{t('lost_found')}</Link>
            {user && (
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-xl font-black text-gray-900 border-b pb-3">
                Dashboard
              </Link>
            )}

            <div className="grid grid-cols-3 gap-2 mt-2">
              <button onClick={() => { changeLanguage('en'); setIsMenuOpen(false); }} className={`py-2.5 rounded-xl text-xs font-black ${i18n.language === 'en' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-900'}`}>{t('english')}</button>
              <button onClick={() => { changeLanguage('fr'); setIsMenuOpen(false); }} className={`py-2.5 rounded-xl text-xs font-black ${i18n.language === 'fr' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-900'}`}>{t('french')}</button>
              <button onClick={() => { changeLanguage('ar'); setIsMenuOpen(false); }} className={`py-2.5 rounded-xl text-xs font-black ${i18n.language === 'ar' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-900'}`}>{t('arabic')}</button>
            </div>

            {user ? (
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="mt-auto w-full py-3 text-center font-black text-red-600 border-2 border-red-100 bg-red-50 rounded-2xl"
              >
                {t('logout')}
              </button>
            ) : (
              <div className="mt-auto flex flex-col gap-3 pb-2">
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full py-3 text-center font-black text-gray-900 border-2 rounded-2xl">{t('login')}</Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)} className="w-full py-3 text-center font-black bg-primary-600 text-white rounded-2xl">{t('register')}</Link>
              </div>
            )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
