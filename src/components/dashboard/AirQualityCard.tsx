import React from 'react';
import { Wind, MapPin, ChevronRight } from 'lucide-react';

interface AirQualityCardProps {
  onNavigate: (view: 'landing' | 'dashboard' | 'airquality') => void;
}

export default function AirQualityCard({ onNavigate }: AirQualityCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">Air Quality (AQI)</h3>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin size={14} />
          <span>Mexico City, Mexico</span>
        </div>
      </div>

      <div className="text-center mb-4">
        <div className="text-6xl font-bold text-brand-warning mb-2">100</div>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-brand-warning rounded-full text-sm font-semibold">
          <Wind size={16} />
          Moderate
        </div>
      </div>

      <button
        onClick={() => onNavigate('airquality')}
        className="w-full flex items-center justify-center gap-2 text-brand-purple hover:text-brand-purple font-semibold transition-colors"
      >
        View Details
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
