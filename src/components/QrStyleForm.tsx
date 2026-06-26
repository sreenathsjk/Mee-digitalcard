import React from 'react';
import { 
  Paintbrush, 
  Sliders, 
  Grid, 
  Circle, 
  Square, 
  Sparkles,
  Check,
  RotateCcw,
  User,
  Ban,
  Image as ImageIcon
} from 'lucide-react';
import { QrStyleConfig, CardTemplateConfig } from '../types';

interface QrStyleFormProps {
  qrStyle: QrStyleConfig;
  onChange: (updated: QrStyleConfig) => void;
  template: CardTemplateConfig;
}

const COLOR_PRESETS = [
  { name: 'MeeCards Saffron', value: '#FF6B00' },
  { name: 'Indigo Dream', value: '#4f46e5' },
  { name: 'Crimson Red', value: '#dc2626' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Cyber Blue', value: '#06b6d4' },
  { name: 'Midnight Jet', value: '#1e293b' },
  { name: 'Gold Dust', value: '#d97706' },
  { name: 'Fuchsia Glow', value: '#d946ef' }
];

export default function QrStyleForm({ qrStyle, onChange, template }: QrStyleFormProps) {
  const updateStyle = (key: keyof QrStyleConfig, value: any) => {
    onChange({
      ...qrStyle,
      [key]: value
    });
  };

  const handleMatchCardColor = () => {
    // Sync to template secondary color
    onChange({
      ...qrStyle,
      color: template.colorPalette.secondary
    });
  };

  const handleResetStyle = () => {
    onChange({
      markerShape: 'squares',
      dataShape: 'squares',
      color: '#FF6B00',
      bgColor: '#ffffff',
      logoType: 'none'
    });
  };

  return (
    <div className="bg-[#0a0a0d] border border-neutral-900 rounded-2xl shadow-2xl p-5 md:p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-900/60 pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#FF6B00]" />
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-white leading-none">Custom QR Code Style</h3>
        </div>
        <button
          onClick={handleResetStyle}
          className="text-[10px] uppercase font-bold text-neutral-500 hover:text-[#FF6B00] flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset QR styles to default"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Marker Shape Picker */}
      <div className="space-y-2.5">
        <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          Marker Ring Shape (Finders)
        </label>
        <div className="grid grid-cols-3 gap-2">
          
          <button
            type="button"
            onClick={() => updateStyle('markerShape', 'squares')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.markerShape === 'squares'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <Square className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Squares</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('markerShape', 'rounded')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.markerShape === 'rounded'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <div className="w-5 h-5 mb-1 border-2 border-current rounded-md flex items-center justify-center">
              <span className="w-2 h-2 bg-current rounded-sm" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Rounded</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('markerShape', 'dots')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.markerShape === 'dots'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <Circle className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Dots</span>
          </button>

        </div>
      </div>

      {/* Data pixel shape picker */}
      <div className="space-y-2.5">
        <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          Inner Data Pixels Shape
        </label>
        <div className="grid grid-cols-3 gap-2">
          
          <button
            type="button"
            onClick={() => updateStyle('dataShape', 'squares')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.dataShape === 'squares'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <Grid className="w-5 h-5 mb-1 text-neutral-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Square Matrix</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('dataShape', 'rounded')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.dataShape === 'rounded'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <div className="flex gap-0.5 justify-center mb-1">
              <span className="w-1.5 h-1.5 bg-current rounded-full" />
              <span className="w-1.5 h-1.5 bg-current rounded-full" />
              <span className="w-1.5 h-1.5 bg-current rounded-full" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Rounded Pills</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('dataShape', 'dots')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.dataShape === 'dots'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <div className="w-2 h-2 bg-current rounded-full mb-2.5 mt-1.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Sparse Dots</span>
          </button>

        </div>
      </div>

      {/* QR Code Color picker */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
            QR Foreground Color
          </label>
          <button
            type="button"
            onClick={handleMatchCardColor}
            className="text-[10px] text-[#FF6B00] bg-[#FF6B00]/10 hover:bg-[#FF6B00]/20 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer border border-[#FF6B00]/25"
          >
            <Sparkles className="w-2.5 h-2.5" />
            <span>Match Card Color</span>
          </button>
        </div>

        {/* Custom Hex input + Preview */}
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-neutral-800 shadow-xs ring-offset-2 ring-offset-[#060608] shrink-0">
            <input 
              type="color" 
              value={qrStyle.color} 
              onChange={(e) => updateStyle('color', e.target.value)}
              className="absolute inset-0 w-full h-full p-0 border-none cursor-pointer scale-150"
            />
          </div>
          <div className="flex-1 min-w-0">
            <input 
              type="text" 
              value={qrStyle.color} 
              onChange={(e) => updateStyle('color', e.target.value)}
              placeholder="#FF6B00"
              className="w-full px-3 py-1.5 bg-neutral-950 border border-neutral-855 rounded-xl text-xs font-mono text-white focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
            />
          </div>
        </div>

        {/* Dynamic Color presets */}
        <div className="flex flex-wrap gap-2 pt-1">
          {COLOR_PRESETS.map((pst) => (
            <button
              key={pst.name}
              type="button"
              onClick={() => updateStyle('color', pst.value)}
              className={`w-6 h-6 rounded-full border transition-all cursor-pointer relative flex items-center justify-center ${
                qrStyle.color.toLowerCase() === pst.value.toLowerCase()
                  ? 'scale-110 shadow-sm border-white ring-2 ring-[#FF6B00]/50'
                  : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: pst.value }}
              title={pst.name}
            >
              {qrStyle.color.toLowerCase() === pst.value.toLowerCase() && (
                <Check className="w-3 h-3 text-white drop-shadow-xs" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* QR Background Option */}
      <div className="space-y-2.5 pt-1">
        <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          QR Background Color
        </label>
        <div className="grid grid-cols-2 gap-2">
          
          <button
            type="button"
            onClick={() => updateStyle('bgColor', '#ffffff')}
            className={`py-2.5 px-3 rounded-xl border text-center transition-all text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 ${
              qrStyle.bgColor === '#ffffff'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-white'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <span className="w-3.5 h-3.5 bg-white border border-neutral-700 rounded-md box-border" />
            <span>Solid White</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('bgColor', 'transparent')}
            className={`py-2.5 px-3 rounded-xl border text-center transition-all text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 ${
              qrStyle.bgColor === 'transparent'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00]'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <span className="w-3.5 h-3.5 bg-neutral-950 border-2 border-dashed border-neutral-700 rounded-md box-border" />
            <span>Transparent</span>
          </button>

        </div>
      </div>

      {/* QR Central Logo Option */}
      <div className="space-y-2.5 pt-1">
        <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          Center Logo Overlay
        </label>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => updateStyle('logoType', 'none')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              (!qrStyle.logoType || qrStyle.logoType === 'none')
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <Ban className="w-4 h-4 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">None</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('logoType', 'avatar')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.logoType === 'avatar'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <User className="w-4 h-4 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Avatar</span>
          </button>

          <button
            type="button"
            onClick={() => updateStyle('logoType', 'brand')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
              qrStyle.logoType === 'brand'
                ? 'border-[#FF6B00] bg-[#FF6B00]/10 text-[#FF6B00] shadow-sm font-bold'
                : 'border-neutral-900 bg-neutral-950/40 text-neutral-400 hover:bg-neutral-900/40'
            }`}
          >
            <Sparkles className="w-4 h-4 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">MeeCards</span>
          </button>
        </div>
      </div>

    </div>
  );
}
