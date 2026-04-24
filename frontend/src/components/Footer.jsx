import { Mail, Phone, MapPin, Globe, Camera, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-3xl font-black tracking-tighter text-white mb-6 block">MoroccoStay</Link>
          <p className="text-gray-400 font-medium leading-relaxed">
            {t('footer_desc')}
          </p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">{t('quick_links')}</h4>
          <ul className="space-y-4 text-gray-400 font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">{t('home')}</Link></li>
            <li><Link to="/search" className="hover:text-white transition-colors">{t('explore')}</Link></li>
            <li><Link to="/lost-found" className="hover:text-white transition-colors">{t('lost_found')}</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">{t('become_owner')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">{t('support')}</h4>
          <ul className="space-y-4 text-gray-400 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">{t('help_center')}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t('safety_info')}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t('cancellation_options')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">{t('contact_us')}</h4>
          <ul className="space-y-4 text-gray-400 font-medium">
            <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary-500" /> +212 5XX XX XX XX</li>
            <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-primary-500" /> contact@moroccostay.ma</li>
            <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary-500" /> Marrakech, Morocco</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 font-medium">© 2026 MoroccoStay. {t('all_rights')}.</p>
        <div className="flex items-center gap-6">
          <Globe className="w-6 h-6 text-gray-500 hover:text-white cursor-pointer transition-colors" />
          <Camera className="w-6 h-6 text-gray-500 hover:text-white cursor-pointer transition-colors" />
          <MessageSquare className="w-6 h-6 text-gray-500 hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
}
