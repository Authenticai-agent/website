import React from 'react';
import { FileText } from 'lucide-react';

export default function DailyBriefing() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="text-blue-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Daily Briefing</h3>
        </div>
      </div>

      <div className="space-y-3">
        <div style={{ color: 'rgb(55, 65, 81)', fontSize: '13px', lineHeight: '1.5', marginBottom: '2px' }}>
          Good evening, Alex. ⚠️ Today's breathing risk is MODERATE for your moderate asthma (driven by smog (Ozone)). Take standard precautions.
        </div>

        <div style={{ fontSize: '15px', fontWeight: '600', color: 'rgb(17, 24, 39)', marginTop: '16px', marginBottom: '8px', paddingBottom: '4px', borderBottom: '2px solid rgb(229, 231, 235)' }}>
          📍 CURRENT CONDITIONS (as of 06:29 PM local time)
        </div>

        <div style={{ backgroundColor: 'rgb(240, 253, 244)', borderLeft: '3px solid rgb(34, 197, 94)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(22, 101, 52)', fontWeight: '500' }}>• Tiny particles (PM2.5) are 6.3 - EXCELLENT ✓. Air is clean for outdoor exercise.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(254, 252, 232)', borderLeft: '3px solid rgb(234, 179, 8)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(133, 77, 14)', fontWeight: '500' }}>• Smog (Ozone) is 57 ppb - slightly elevated right now. Can irritate airways during heavy exercise. Note: Levels may rise later in the day.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(240, 253, 244)', borderLeft: '3px solid rgb(34, 197, 94)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(22, 101, 52)', fontWeight: '500' }}>• Car exhaust (NO₂) is 2 ppb - low. Minimal traffic pollution impact.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(240, 253, 244)', borderLeft: '3px solid rgb(34, 197, 94)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(22, 101, 52)', fontWeight: '500' }}>• Factory smoke (SO₂) is 1 ppb - low. Minimal industrial pollution.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(240, 253, 244)', borderLeft: '3px solid rgb(34, 197, 94)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(22, 101, 52)', fontWeight: '500' }}>• Carbon monoxide (CO) is 240 μg/m³ - low. Minimal impact from car emissions.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(240, 253, 244)', borderLeft: '3px solid rgb(34, 197, 94)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(22, 101, 52)', fontWeight: '500' }}>• Pollen is LOW (1/100). Minimal allergy impact today. Good conditions for outdoor activities.</span>
        </div>

        <div style={{ backgroundColor: 'rgb(239, 246, 255)', borderLeft: '3px solid rgb(59, 130, 246)', padding: '6px 10px', marginBottom: '3px', borderRadius: '0px 3px 3px 0px', fontSize: '13px', lineHeight: '1.4' }}>
          <span style={{ color: 'rgb(30, 64, 175)', fontWeight: '500' }}>• CALM CONDITIONS (3 km/h / 2 mph) - very light wind today. Pollutants may linger longer than usual.</span>
        </div>

        <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgb(229, 231, 235)', fontSize: '11px', color: 'rgb(107, 114, 128)' }}>
          Generated 10/5/2025, 2:29 PM
        </div>
      </div>

      <div className="border-l-4 border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <span className="text-2xl mr-2">🎯</span>
          Your Action Plan
        </h3>
        <div className="space-y-2">
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">🏃</span>
            <span className="text-sm text-gray-800 leading-relaxed">🏔️ Add hills or stairs to build lung capacity</span>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">⚡</span>
            <span className="text-sm text-gray-800 leading-relaxed">🏃 Try high-intensity interval training</span>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">🎵</span>
            <span className="text-sm text-gray-800 leading-relaxed">🌞 Outdoor concert or event</span>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">💊</span>
            <span className="text-sm text-gray-800 leading-relaxed">Take controller medication 30 minutes before outdoor activity — Reduces exercise-induced symptoms by 70%</span>
          </div>
        </div>
      </div>

      <div className="border-l-4 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 mt-4">
        <h3 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
          <span className="text-2xl mr-2">💪</span>
          Wellness Boost
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-green-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">💧</span>
            <span className="text-sm text-gray-800 leading-relaxed">• 💧 Drink water hourly to maintain optimal mucus consistency</span>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-green-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">🧘</span>
            <span className="text-sm text-gray-800 leading-relaxed">• 🧘 10-min meditation reduces inflammation markers 35%</span>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-green-100 hover:shadow-md transition-shadow">
            <span className="text-xl flex-shrink-0">🥜</span>
            <span className="text-sm text-gray-800 leading-relaxed">• 🥜 Peanuts' resveratrol protects lung function 28% - 15 daily</span>
          </div>
        </div>
      </div>
    </div>
  );
}
