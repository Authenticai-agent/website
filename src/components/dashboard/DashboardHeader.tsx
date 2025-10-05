import React from 'react';
import { MapPin } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <div className="mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
        Good evening, Alex!
      </h1>
      <div className="flex items-center gap-2 text-slate-600">
        <MapPin size={16} />
        <span>Mexico City, Mexico</span>
      </div>
    </div>
  );
}
