import React from 'react';
import logoImage from '../assets/images/Authenticai_logo.png';

export default function Logo({ className = "", size = 32 }: { className?: string; size?: number }) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <img
          src={logoImage}
          alt="Authenticai Logo"
          width={size}
          height={size}
          className="flex-shrink-0"
        />
        <span className="text-white font-bold" style={{ fontSize: size * 0.6 }}>authenticai</span>
      </div>
    );
  }
  