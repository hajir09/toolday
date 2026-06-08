import React from 'react';

export default function AdBanner({ type = 'horizontal' }) {
  // type: 'horizontal' (728x90), 'rectangle' (300x250), 'responsive' (full width auto height)
  const styles = {
    horizontal: "w-full max-w-[728px] h-[90px] min-h-[90px]",
    rectangle: "w-full max-w-[300px] h-[250px] min-h-[250px]",
    responsive: "w-full h-[90px] md:h-[120px]",
    square: "w-full aspect-square max-w-[300px]"
  };

  const selectedClass = styles[type] || styles.horizontal;

  return (
    <div className={`mx-auto bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 overflow-hidden relative ${selectedClass}`}>
      <span className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1 z-10">Ruang Iklan</span>
      <span className="text-[10px] opacity-50 text-center px-4 z-10">Tempatkan Script Google AdSense (Auto Ads) di Sini</span>
      
      {/* Fake shimmering effect for preview */}
      <div className="absolute inset-0 -translate-x-full animate-[pulse_2s_infinite] bg-white/40 skew-x-12"></div>
    </div>
  );
}
