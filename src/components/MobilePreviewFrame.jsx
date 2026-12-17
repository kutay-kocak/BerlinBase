import React, { useState } from 'react';
import { Smartphone, Monitor, RotateCw } from 'lucide-react';

const DEVICE_PRESETS = [
  { id: 'android-std', label: 'Android (412×860)', width: 412, height: 860 },
  { id: 'android-sm', label: 'Compact (360×780)', width: 360, height: 780 },
  { id: 'ios-std', label: 'iPhone (390×844)', width: 390, height: 844 },
];

export default function MobilePreviewFrame() {
  const [presetId, setPresetId] = useState('android-std');
  const [reloadKey, setReloadKey] = useState(0);

  const preset = DEVICE_PRESETS.find((d) => d.id === presetId) || DEVICE_PRESETS[0];

  // Build iframe URL keeping current search params plus frame=1 so Tailwind media queries use real phone width
  const iframeUrl = (() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', 'app');
      url.searchParams.set('frame', '1');
      return `${url.pathname}${url.search}`;
    } catch {
      return '/?mode=app&frame=1';
    }
  })();

  return (
    <div className="min-h-screen bg-[#07080D] text-[#F8F9FA] flex flex-col items-center justify-start py-4 px-4 font-sans">
      {/* Compact Local Mobile Preview Toolbar */}
      <div className="w-full max-w-3xl mb-4 bg-[#14151F] border border-white/10 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-bvg-yellow text-bvg-dark flex items-center justify-center font-black">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white leading-tight">
              CityBase Mobile Preview
            </p>
            <p className="text-[10px] text-gray-400">
              Real {preset.width}px mobile viewport (touch UI &amp; bottom nav active)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DEVICE_PRESETS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setPresetId(d.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-metro cursor-pointer border ${
                presetId === d.id
                  ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/15 hover:text-white'
              }`}
            >
              {d.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white border border-white/10 transition-metro cursor-pointer"
            title="Reload mobile preview"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <a
            href="/"
            className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-metro"
            title="Switch to full desktop website"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </a>
        </div>
      </div>

      {/* Realistic Phone Frame Bezel */}
      <div
        className="relative bg-[#1B1C26] p-3 rounded-[44px] border-[3px] border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.85)] transition-all duration-300"
        style={{ width: preset.width + 24 }}
      >
        {/* Top Android Status Bar / Camera Punch-Hole */}
        <div className="h-7 bg-[#0B0C12] rounded-t-[32px] px-6 flex items-center justify-between text-[10px] font-mono text-gray-300 select-none border-b border-white/5">
          <span>09:41</span>
          <div className="w-3 h-3 rounded-full bg-[#1B1C26] border border-white/15" aria-hidden="true" />
          <span>5G • 100%</span>
        </div>

        {/* True Mobile-Width Viewport Iframe */}
        <iframe
          key={`${presetId}-${reloadKey}`}
          src={iframeUrl}
          title="CityBase Mobile App Preview"
          className="block bg-[#0B0C12] rounded-b-[32px] border-0"
          style={{
            width: `${preset.width}px`,
            height: `min(${preset.height}px, calc(100vh - 140px))`,
          }}
        />
      </div>
    </div>
  );
}
