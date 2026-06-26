import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Sparkles, 
  ExternalLink, 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  UserPlus, 
  Check, 
  Share2,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Youtube,
  Link2,
  RefreshCw
} from 'lucide-react';
import { Profile, CardTemplateConfig, QrStyleConfig } from '../types';
import CardPreview from './CardPreview';
import { downloadVCard } from '../utils/urlState';
import CustomQRCode from './CustomQRCode';

interface PublicCardViewProps {
  profile: Profile;
  template: CardTemplateConfig;
  onGoToEditor: () => void;
  qrStyle?: QrStyleConfig;
}

function hexToHsl(hex: string): { h: number, s: number, l: number } {
  hex = hex.replace(/^#/, '');
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

interface InteractiveTheme {
  primaryBg: string;
  radialGlowColor: string;
  cardStyle: React.CSSProperties;
  badgeStyle: string;
  buttonClass: string;
  buttonIconStyle: React.CSSProperties;
  textSecondaryClass: string;
  textAccentClass: string;
  qrBorderGlow: string;
  footerCtaClass: string;
  footerCtaGlowStyle: React.CSSProperties;
}

const getInteractiveTheme = (palette: any): InteractiveTheme => {
  const pName = (palette.name || '').toLowerCase();
  const pHex = palette.primary || '#1e1b4b';
  const sHex = palette.secondary || '#4f46e5';

  let hsl = { h: 220, s: 50, l: 30 };
  try {
    hsl = hexToHsl(pHex);
  } catch (e) {
    console.warn("Could not parse primary color:", e);
  }

  let category: 'black' | 'blue' | 'green' | 'red' | 'purple' = 'blue';

  if (pName.includes('onyx') || pName.includes('carbon') || pName.includes('minimal') || pName.includes('shadow') || pName.includes('black') || hsl.l < 18 || hsl.s < 12) {
    category = 'black';
  } else if (pName.includes('emerald') || pName.includes('green') || pName.includes('eco') || pName.includes('lime') || pName.includes('botanical') || (hsl.h >= 75 && hsl.h <= 160)) {
    category = 'green';
  } else if (pName.includes('rose') || pName.includes('orange') || pName.includes('sunset') || pName.includes('crimson') || pName.includes('red') || (hsl.h >= 340 || hsl.h <= 35)) {
    category = 'red';
  } else if (pName.includes('purple') || pName.includes('lavender') || pName.includes('violet') || pName.includes('indigo') || (hsl.h >= 255 && hsl.h <= 315)) {
    category = 'purple';
  } else {
    category = 'blue';
  }

  switch (category) {
    case 'black':
      return {
        primaryBg: 'radial-gradient(circle at 50% 10%, #1c1917 0%, #0c0a09 100%)',
        radialGlowColor: 'rgba(234, 179, 8, 0.08)',
        cardStyle: {
          background: 'linear-gradient(135deg, rgba(28, 25, 23, 0.85) 0%, rgba(12, 10, 9, 0.95) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8), 0 0 25px rgba(234, 179, 8, 0.12)',
        },
        badgeStyle: 'bg-amber-500/10 border border-amber-500/20 text-amber-400',
        buttonClass: 'group bg-stone-900/60 hover:bg-stone-900/90 border border-stone-800 hover:border-amber-500/40 hover:shadow-[0_0_15px_rgba(234,179,8,0.25)] text-stone-100 transition-all font-semibold rounded-xl text-xs flex items-center justify-center gap-2 py-3 px-3 shadow-inner hover:scale-[1.015] active:scale-[0.985] duration-300',
        buttonIconStyle: { color: '#fbbf24', filter: 'drop-shadow(0 0 4px rgba(251, 191, 36, 0.5))' },
        textSecondaryClass: 'text-stone-400',
        textAccentClass: 'text-amber-400 font-extrabold tracking-widest uppercase',
        qrBorderGlow: 'shadow-[0_0_30px_rgba(234,179,8,0.25)] border border-amber-500/30',
        footerCtaClass: 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-stone-950 font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 py-3 px-6 shadow-lg hover:scale-102 active:scale-98 relative overflow-hidden group',
        footerCtaGlowStyle: {
          boxShadow: '0 0 25px rgba(245, 158, 11, 0.4)',
        }
      };

    case 'green':
      return {
        primaryBg: 'radial-gradient(circle at 50% 10%, #022c22 0%, #020617 100%)',
        radialGlowColor: 'rgba(132, 204, 22, 0.1)',
        cardStyle: {
          background: 'linear-gradient(135deg, rgba(2, 44, 34, 0.8) 0%, rgba(2, 6, 23, 0.95) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.75), 0 0 25px rgba(132, 204, 22, 0.12)',
        },
        badgeStyle: 'bg-lime-500/10 border border-lime-500/20 text-lime-400',
        buttonClass: 'group bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-900/60 hover:border-lime-500/40 hover:shadow-[0_0_15px_rgba(132,204,22,0.25)] text-emerald-50 transition-all font-semibold rounded-xl text-xs flex items-center justify-center gap-2 py-3 px-3 shadow-inner hover:scale-[1.015] active:scale-[0.985] duration-300',
        buttonIconStyle: { color: '#a3e635', filter: 'drop-shadow(0 0 4px rgba(163, 230, 53, 0.5))' },
        textSecondaryClass: 'text-emerald-300/80',
        textAccentClass: 'text-lime-400 font-extrabold tracking-widest uppercase',
        qrBorderGlow: 'shadow-[0_0_30px_rgba(132,204,22,0.25)] border border-lime-500/30',
        footerCtaClass: 'bg-gradient-to-r from-lime-500 via-emerald-400 to-green-600 hover:from-lime-400 hover:to-green-500 text-stone-950 font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 py-3 px-6 shadow-lg hover:scale-102 active:scale-98 relative overflow-hidden group',
        footerCtaGlowStyle: {
          boxShadow: '0 0 25px rgba(132, 204, 22, 0.4)',
        }
      };

    case 'red':
      return {
        primaryBg: 'radial-gradient(circle at 50% 10%, #1e0707 0%, #030712 100%)',
        radialGlowColor: 'rgba(249, 115, 22, 0.1)',
        cardStyle: {
          background: 'linear-gradient(135deg, rgba(30, 7, 7, 0.8) 0%, rgba(3, 7, 18, 0.95) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.75), 0 0 25px rgba(249, 115, 22, 0.12)',
        },
        badgeStyle: 'bg-orange-500/10 border border-orange-500/20 text-orange-400',
        buttonClass: 'group bg-stone-900/50 hover:bg-stone-900/80 border border-stone-800/60 hover:border-orange-500/40 hover:shadow-[0_0_15px_rgba(249,115,22,0.25)] text-stone-50 transition-all font-semibold rounded-xl text-xs flex items-center justify-center gap-2 py-3 px-3 shadow-inner hover:scale-[1.015] active:scale-[0.985] duration-300',
        buttonIconStyle: { color: '#fb8231', filter: 'drop-shadow(0 0 4px rgba(251, 130, 49, 0.5))' },
        textSecondaryClass: 'text-stone-450',
        textAccentClass: 'text-orange-400 font-extrabold tracking-widest uppercase',
        qrBorderGlow: 'shadow-[0_0_30px_rgba(249,115,22,0.25)] border border-orange-500/30',
        footerCtaClass: 'bg-gradient-to-r from-orange-500 via-rose-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 py-3 px-6 shadow-lg hover:scale-102 active:scale-98 relative overflow-hidden group',
        footerCtaGlowStyle: {
          boxShadow: '0 0 25px rgba(249, 115, 22, 0.4)',
        }
      };

    case 'purple':
      return {
        primaryBg: 'radial-gradient(circle at 50% 10%, #1e1b4b 0%, #030712 100%)',
        radialGlowColor: 'rgba(168, 85, 247, 0.12)',
        cardStyle: {
          background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.8) 0%, rgba(3, 7, 18, 0.95) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.75), 0 0 25px rgba(168, 85, 247, 0.12)',
        },
        badgeStyle: 'bg-purple-500/10 border border-purple-500/20 text-purple-400',
        buttonClass: 'group bg-purple-950/20 hover:bg-purple-950/50 border border-purple-900/60 hover:border-purple-400/40 hover:shadow-[0_0_15px_rgba(168, 85, 247, 0.25)] text-purple-50 transition-all font-semibold rounded-xl text-xs flex items-center justify-center gap-2 py-3 px-3 shadow-inner hover:scale-[1.015] active:scale-[0.985] duration-300',
        buttonIconStyle: { color: '#c084fc', filter: 'drop-shadow(0 0 4px rgba(192, 132, 252, 0.5))' },
        textSecondaryClass: 'text-purple-300/80',
        textAccentClass: 'text-purple-400 font-extrabold tracking-widest uppercase',
        qrBorderGlow: 'shadow-[0_0_30px_rgba(168, 85, 247, 0.25)] border border-purple-500/30',
        footerCtaClass: 'bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-600 hover:from-fuchsia-400 hover:to-indigo-500 text-white font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 py-3 px-6 shadow-lg hover:scale-102 active:scale-98 relative overflow-hidden group',
        footerCtaGlowStyle: {
          boxShadow: '0 0 25px rgba(168, 85, 247, 0.4)',
        }
      };

    default:
      return {
        primaryBg: `radial-gradient(circle at 50% 10%, ${pHex}77 0%, #030712 100%)`,
        radialGlowColor: `${sHex}1a`,
        cardStyle: {
          background: `linear-gradient(135deg, ${pHex}66 0%, #030712f0 100%)`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.75), 0 0 25px ${sHex}22`,
        },
        badgeStyle: 'bg-sky-500/10 border border-sky-500/20 text-sky-400',
        buttonClass: `group bg-slate-950/40 hover:bg-slate-950/70 border border-slate-900/60 hover:border-sky-400/40 hover:shadow-[0_0_15px_${sHex}33] text-slate-100 transition-all font-semibold rounded-xl text-xs flex items-center justify-center gap-2 py-3 px-3 shadow-inner hover:scale-[1.015] active:scale-[0.985] duration-300`,
        buttonIconStyle: { color: sHex, filter: `drop-shadow(0 0 4px ${sHex}80)` },
        textSecondaryClass: 'text-slate-400',
        textAccentClass: 'text-cyan-400 font-extrabold tracking-widest uppercase',
        qrBorderGlow: `shadow-[0_0_30px_${sHex}33] border border-sky-500/30`,
        footerCtaClass: `bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 py-3 px-6 shadow-lg hover:scale-102 active:scale-98 relative overflow-hidden group`,
        footerCtaGlowStyle: {
          boxShadow: `0 0 25px ${sHex}66`,
        }
      };
  }
};

export default function PublicCardView({ profile, template, onGoToEditor, qrStyle }: PublicCardViewProps) {
  const [copied, setCopied] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  useEffect(() => {
    const titleText = profile.name 
      ? `${profile.name} Digital Card` 
      : "MeeCards Digital Card";
    document.title = titleText;
  }, [profile.name]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasContacts = profile.phone || profile.email || profile.website || profile.address;
  const theme = getInteractiveTheme(template.colorPalette);

  return (
    <div 
      className="min-h-screen text-slate-100 flex flex-col justify-between py-8 px-4 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden"
      style={{ background: theme.primaryBg }}
    >
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
      
      {/* Decorative Blur Backdrops (Slowly shifting animated background glow) */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 blur-3xl rounded-full pointer-events-none transition-all duration-1000 animate-pulse" 
        style={{ backgroundColor: theme.radialGlowColor, animationDuration: '8s' }}
      />
      <div 
        className="absolute bottom-12 left-10 w-48 h-48 blur-3xl rounded-full pointer-events-none transition-all duration-1000 animate-pulse" 
        style={{ backgroundColor: theme.radialGlowColor, animationDuration: '10s' }}
      />

      {/* Header element */}
      <header className="max-w-md mx-auto w-full text-center relative z-10">
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${theme.badgeStyle} transition-all duration-300`}>
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>{profile.name ? `${profile.name} Digital Card` : "MeeCards Verified Cardholder"}</span>
        </div>
      </header>

      {/* Hero Body card presentation view */}
      <main className="max-w-md mx-auto w-full my-6 flex-1 flex flex-col justify-center gap-6 relative z-10">
        {/* Real Interactive Card Preview */}
        <div className="w-full flex flex-col items-center">
          <CardPreview 
            profile={profile} 
            template={template} 
            isViewOnly={true} 
            className="w-full"
            qrStyle={qrStyle}
            isFlipped={isCardFlipped}
            onFlip={() => setIsCardFlipped(!isCardFlipped)}
          />
          <button
            onClick={() => setIsCardFlipped(!isCardFlipped)}
            className="mt-3.5 inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 hover:bg-white/10 active:bg-white/15 text-slate-300 hover:text-white rounded-full text-xs font-bold border border-white/5 hover:border-[#FF6B00]/40 shadow-sm transition-all duration-300 cursor-pointer hover:shadow-[0_0_12px_rgba(255,107,0,0.15)]"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Flip Card</span>
          </button>
        </div>

        {/* Dynamic Interactive Call-to-actions */}
        <div 
          className="rounded-2xl p-5 border transition-all duration-500"
          style={theme.cardStyle}
        >
          <h4 className={`text-xs border-b border-white/5 pb-2 mb-4 font-bold tracking-wider ${theme.textAccentClass}`}>
            Quick Actions
          </h4>

          {/* Core address buttons */}
          <div className="grid grid-cols-2 gap-3">
            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                className={theme.buttonClass}
              >
                <Phone className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200" style={theme.buttonIconStyle} />
                <span>Call Phone</span>
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className={theme.buttonClass}
              >
                <Mail className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200" style={theme.buttonIconStyle} />
                <span>Send Email</span>
              </a>
            )}

            {profile.website && (
              <a
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${theme.buttonClass} truncate`}
              >
                <Globe className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">Visit Hub</span>
              </a>
            )}

            {profile.address && (
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(profile.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <MapPin className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200" style={theme.buttonIconStyle} />
                <span>Map Route</span>
              </a>
            )}

            {/* Social media links added directly to Quick Actions */}
            {profile.socials?.linkedin && (
              <a
                href={profile.socials.linkedin.startsWith('http') ? profile.socials.linkedin : `https://${profile.socials.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Linkedin className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">LinkedIn</span>
              </a>
            )}

            {profile.socials?.github && (
              <a
                href={(profile.socials.github.includes('/') || profile.socials.github.startsWith('http')) ? (profile.socials.github.startsWith('http') ? profile.socials.github : `https://${profile.socials.github}`) : `https://github.com/${profile.socials.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Github className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">GitHub</span>
              </a>
            )}

            {profile.socials?.twitter && (
              <a
                href={profile.socials.twitter.startsWith('http') ? profile.socials.twitter : `https://${profile.socials.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Twitter className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">Twitter / X</span>
              </a>
            )}

            {profile.socials?.instagram && (
              <a
                href={profile.socials.instagram.startsWith('http') ? profile.socials.instagram : `https://${profile.socials.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Instagram className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">Instagram</span>
              </a>
            )}

            {profile.socials?.youtube && (
              <a
                href={profile.socials.youtube.startsWith('http') ? profile.socials.youtube : `https://${profile.socials.youtube}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Youtube className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">YouTube</span>
              </a>
            )}

            {profile.socials?.customLabel && profile.socials?.customUrl && (
              <a
                href={profile.socials.customUrl.startsWith('http') ? profile.socials.customUrl : `https://${profile.socials.customUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className={theme.buttonClass}
              >
                <Link2 className="w-3.5 h-3.5 transition-transform group-hover:scale-105 duration-200 shrink-0" style={theme.buttonIconStyle} />
                <span className="truncate">{profile.socials.customLabel}</span>
              </a>
            )}
          </div>

          <div className="pt-3 flex items-center justify-between gap-2.5 text-xs border-t border-white/5 mt-3">
            <button
              onClick={handleCopyLink}
              className="flex-1 py-2.5 px-2 bg-white/5 hover:bg-white/10 active:bg-white/15 text-slate-300 rounded-lg flex items-center justify-center gap-1.5 transition-all text-[11px] font-semibold border border-white/5 hover:border-white/10 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsCardFlipped(!isCardFlipped)}
              className="flex-1 py-2.5 px-2 bg-white/5 hover:bg-white/10 active:bg-white/15 text-slate-300 rounded-lg flex items-center justify-center gap-1.5 transition-all text-[11px] font-semibold border border-white/5 hover:border-white/10 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
              <span>Flip card</span>
            </button>

            <button
              onClick={() => setShowQRModal(true)}
              className="flex-1 py-2.5 px-2 bg-white/5 hover:bg-white/10 active:bg-white/15 text-slate-300 rounded-lg flex items-center justify-center gap-1.5 transition-all text-[11px] font-semibold border border-white/5 hover:border-white/10 cursor-pointer"
            >
              <span className="truncate">Show QR</span>
            </button>
          </div>
        </div>

        {/* Short Presentation Bio */}
        {profile.bio && (
          <div 
            className="rounded-2xl p-4 text-center border transition-all duration-300"
            style={{
              background: theme.cardStyle.background,
              borderColor: theme.cardStyle.borderColor,
              backdropFilter: theme.cardStyle.backdropFilter,
              WebkitBackdropFilter: theme.cardStyle.backdropFilter
            }}
          >
            <p className={`text-xs italic font-light leading-relaxed ${theme.textSecondaryClass}`}>"{profile.bio}"</p>
          </div>
        )}
      </main>

      {/* Footer view */}
      <footer className="max-w-md mx-auto w-full text-center relative z-10 pt-6">
        <p className="text-[10px] text-slate-500 font-medium tracking-wide mt-4 uppercase">
          MeeCards © 2026 • Contactless Exchange
        </p>
      </footer>

      {/* QR Code Presentation Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div 
            className="border rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl relative overflow-hidden"
            style={{
              background: theme.cardStyle.background,
              borderColor: theme.cardStyle.borderColor,
              boxShadow: theme.cardStyle.boxShadow,
            }}
          >
            <div className="absolute -top-10 -right-10 w-24 h-24 blur-3xl rounded-full pointer-events-none" style={{ backgroundColor: theme.radialGlowColor }} />
            <h3 className={`text-sm font-bold uppercase tracking-widest ${theme.textAccentClass}`}>Scan to Save Details</h3>
            
            <div className={`w-48 h-48 bg-white p-3 rounded-2xl mx-auto flex items-center justify-center transition-all ${theme.qrBorderGlow}`}>
              <CustomQRCode
                value={window.location.href}
                size={168}
                markerShape={qrStyle?.markerShape || 'squares'}
                dataShape={qrStyle?.dataShape || 'squares'}
                color={qrStyle?.color || template.colorPalette.secondary}
                bgColor={qrStyle?.bgColor || '#ffffff'}
                logoType={qrStyle?.logoType}
                avatarUrl={profile.avatarUrl}
                userName={profile.name}
              />
            </div>
            
            <p className={`text-xs ${theme.textSecondaryClass}`}>Point phone camera to scan, save, and add to your active contacts.</p>
            
            <button
              onClick={() => setShowQRModal(false)}
              className="w-full py-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-xs rounded-xl hover:scale-101 active:scale-99 transition-all tracking-wider uppercase border border-white/5 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
