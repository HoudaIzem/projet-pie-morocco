import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import api from '../api/axios';
import { LayoutDashboard, Home, BookOpen, Package, Settings, LogOut, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mocking stats for now
    setTimeout(() => {
      setStats({
        bookings: 12,
        properties: 3,
        lost_found: 5
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:block">
        <div className="p-6">
          <span className="text-xl font-black text-primary-600">Dashboard</span>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-50 text-primary-600 font-bold">
            <LayoutDashboard className="w-5 h-5" /> Overview
          </Link>
          <Link to="/search" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-colors">
            <Home className="w-5 h-5" /> Properties
          </Link>
          <Link to="/bookings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-colors">
            <BookOpen className="w-5 h-5" /> My Bookings
          </Link>
          <Link to="/lost-found" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-colors">
            <Package className="w-5 h-5" /> Lost & Found
          </Link>
          <div className="pt-10">
             <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-medium transition-colors">
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black text-gray-900">Welcome back, {user?.name}</h1>
              <p className="text-gray-500">Here's what's happening with your account today.</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-bold text-sm uppercase tracking-wider">Total Bookings</h3>
              <p className="text-4xl font-black mt-2">{stats?.bookings}</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="bg-purple-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-purple-600">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-bold text-sm uppercase tracking-wider">Properties</h3>
              <p className="text-4xl font-black mt-2">{stats?.properties}</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-orange-600">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-gray-500 font-bold text-sm uppercase tracking-wider">Lost Items</h3>
              <p className="text-4xl font-black mt-2">{stats?.lost_found}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <LayoutDashboard className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">New booking request for Riad Marrakech</p>
                      <p className="text-sm text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <button className="text-primary-600 font-bold hover:underline">View</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
