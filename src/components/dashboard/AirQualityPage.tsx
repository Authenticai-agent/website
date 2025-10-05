import React from 'react';
import { useState } from 'react';
import Logo from '../Logo';
import { Menu, X, User, MapPin, Search, Cloud, Droplets, Eye, Gauge, Compass, Sun, Leaf, Flame, CloudRain, AlertCircle, RefreshCw, Lock, Wind, ArrowLeft } from 'lucide-react';

interface AirQualityPageProps {
  onNavigate: (view: 'landing' | 'dashboard' | 'airquality') => void;
}

export default function AirQualityPage({ onNavigate }: AirQualityPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <button
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-2 text-slate-600 hover:text-brand-purple transition-colors"
              >
                <ArrowLeft size={20} />
                <span className="text-sm font-medium">Back to Website</span>
              </button>

              <div className="bg-brand-purple rounded-lg px-3 py-2">
                <Logo size={28} />
              </div>

              <div className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Dashboard
                </button>
                <button className="text-brand-purple font-semibold">
                  Air Quality
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  Privacy
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  FAQ
                </button>
                <button className="text-slate-600 hover:text-slate-900 transition-colors">
                  Premium Features
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all">
                  Upgrade (Coming Soon)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors">
                <User size={20} className="text-slate-600" />
                <span className="text-sm text-slate-700 hidden sm:block">Test</span>
              </button>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Environmental Monitor
          </h1>
          <p className="text-slate-600">Comprehensive real-time environmental data for your location</p>
          <p className="text-sm text-slate-500 mt-1">
            Last updated: {new Date().toLocaleString()} (your local time)
          </p>
        </div>

        {/* Location & Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="text-brand-purple" size={20} />
            <h3 className="text-lg font-semibold text-slate-900">Current Location</h3>
          </div>
          <div className="mb-4">
            <div className="text-xl font-semibold text-slate-900">Mexico City, Mexico</div>
          </div>

          <div className="relative mb-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Mexico City, Mexico'
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            <Leaf size={14} className="text-brand-purple" />
            Type a city name (e.g., "Los Angeles", "London", "Tokyo") to see its environmental data
          </p>
        </div>

        {/* Air Quality */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Wind className="text-brand-warning" size={24} />
              <h3 className="text-xl font-bold text-slate-900">Air Quality</h3>
            </div>
            <div className="text-sm text-slate-500">Current conditions</div>
          </div>

          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-brand-warning rounded-full text-lg font-semibold mb-2">
              <Wind size={20} />
              Moderate
            </div>
            <div className="text-5xl font-bold text-brand-warning mb-4">100</div>
            <div className="text-lg text-slate-600 mb-2">AQI</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
            {[
              { value: '7.5', unit: 'PM2.5 μg/m³', color: 'emerald' },
              { value: '8.5', unit: 'PM10 μg/m³', color: 'emerald' },
              { value: '61.3', unit: 'Ozone μg/m³', color: 'amber' },
              { value: '2.9', unit: 'NO₂ μg/m³', color: 'emerald' },
              { value: '0.9', unit: 'SO₂ μg/m³', color: 'emerald' },
              { value: '270.1', unit: 'CO μg/m³', color: 'amber' },
              { value: '2.6', unit: 'NH₃ μg/m³', color: 'emerald' }
            ].map((item, index) => (
              <div key={index} className="text-center p-3 bg-slate-50 rounded-lg">
                <div className={`text-2xl font-bold text-${item.color}-600 mb-1`}>{item.value}</div>
                <div className="text-xs text-slate-600">{item.unit}</div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-sm text-brand-warning">
              Sensitive individuals should consider reducing prolonged outdoor exertion.
            </p>
          </div>
        </div>

        {/* Weather */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Cloud className="text-blue-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Weather</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: Sun, label: 'Temperature', value: '20.0°C / 67.9°F', color: 'orange' },
              { icon: Droplets, label: 'Humidity', value: '60%', color: 'blue' },
              { icon: Gauge, label: 'Pressure', value: '1012 hPa', color: 'slate' },
              { icon: Eye, label: 'Visibility', value: '10000 km', color: 'cyan' },
              { icon: Compass, label: 'Wind', value: '2.06 m/s / 4.6 mph', color: 'teal' },
              { icon: Sun, label: 'UV Index', value: 'light rain', color: 'amber' }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="p-4 bg-slate-50 rounded-lg">
                  <Icon className={`text-${item.color}-600 mb-2`} size={24} />
                  <div className="text-sm text-slate-600 mb-1">{item.label}</div>
                  <div className="font-semibold text-slate-900">{item.value}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pollen */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Leaf className="text-brand-purple" size={24} />
              <h3 className="text-xl font-bold text-slate-900">Pollen</h3>
            </div>
            <div className="text-sm text-slate-500">Source: pollen.com</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: 'Tree', level: 'Low', color: 'emerald' },
              { label: 'Grass', level: 'Moderate', color: 'amber' },
              { label: 'Weed', level: 'Moderate', color: 'amber' },
              { label: 'Mold', level: 'Low', color: 'emerald' },
              { label: 'Overall Risk', level: 'moderate', color: 'amber' }
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-2">{item.label}</div>
                <div className={`inline-block px-3 py-1 bg-${item.color}-100 text-${item.color}-800 rounded-full text-sm font-semibold`}>
                  {item.level}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* VOCs & Sensors */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="text-blue-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">VOCs & Sensors</h3>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-sm text-slate-600 mb-2">Sensors Found</div>
              <div className="text-3xl font-bold text-blue-600">1</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-sm text-slate-600 mb-2">VOCs</div>
              <div className="text-3xl font-bold text-brand-warning">129</div>
              <div className="text-xs text-slate-500">ppb</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-sm text-slate-600 mb-2">Community PM2.5</div>
              <div className="text-3xl font-bold text-red-600">44.9</div>
              <div className="text-xs text-slate-500">μg/m³</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-sm text-slate-600 mb-2">Data Quality</div>
              <div className="text-lg font-semibold text-brand-warning">limited</div>
            </div>
          </div>

          <p className="text-sm text-slate-600">Closest: 4.9km away</p>
        </div>

        {/* Fire Risk & Precipitation */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="text-orange-600" size={24} />
              <h3 className="text-xl font-bold text-slate-900">Fire Risk</h3>
            </div>

            <div className="space-y-4">
              <div className="text-center p-4 bg-emerald-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-2">Fires within 100km</div>
                <div className="text-5xl font-bold text-brand-purple">0</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-2">Risk Level</div>
                <div className="text-lg font-semibold text-slate-500">Unknown</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <CloudRain className="text-blue-600" size={24} />
              <h3 className="text-xl font-bold text-slate-900">Precipitation</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <span className="text-slate-600">24h Rain</span>
                <span className="font-semibold text-slate-900">2.37 mm</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <span className="text-slate-600">24h Snow</span>
                <span className="font-semibold text-slate-900">0 mm</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <span className="text-slate-600">Intensity</span>
                <span className="font-semibold text-blue-600">light</span>
              </div>
            </div>
          </div>
        </div>

        {/* Solar Activity */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Sun className="text-yellow-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Solar Activity</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Storm Level', value: 'quiet', color: 'emerald' },
              { label: 'Activity', value: 'quiet', color: 'emerald' },
              { label: 'Kp Index', value: '1', color: 'emerald' },
              { label: 'Solar Wind', value: '300 km/s', color: 'blue' }
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-2">{item.label}</div>
                <div className={`font-semibold text-${item.color}-600`}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Features Teaser */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-8 border border-slate-700 mb-6 text-white">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="text-amber-400" size={28} />
            <h3 className="text-2xl font-bold">Coming Soon - Premium Only</h3>
          </div>

          <div className="grid md:grid-cols-5 gap-4 mb-6">
            {[
              { icon: '🔮', label: 'Predictions' },
              { icon: '💪', label: 'Coaching' },
              { icon: '❤️', label: 'Health Tracking' },
              { icon: '🎮', label: 'Journey' },
              { icon: '🏠', label: 'Smart Home' }
            ].map((feature, index) => (
              <div key={index} className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <div className="text-3xl mb-2">{feature.icon}</div>
                <div className="text-sm font-semibold">{feature.label}</div>
              </div>
            ))}
          </div>

          <button className="w-full px-6 py-3 bg-gradient-to-r from-brand-purple to-brand-yellow text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Lock size={16} />
            Upgrade to Premium (Coming Soon)
          </button>
        </div>

        {/* Refresh Button */}
        <div className="flex justify-center">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-6 py-3 bg-white text-slate-900 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all border border-slate-200 flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Wind className="text-emerald-500" size={24} />
              <span className="text-white font-bold">Authenticai</span>
            </div>
            <div className="text-sm text-center">
              <p>© 2025 Authenticai. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
