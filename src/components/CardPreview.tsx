import React, { useState, useMemo } from 'react';
import { 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  QrCode, 
  RefreshCw,
  Linkedin, 
  Github, 
  Twitter, 
  Instagram, 
  Youtube, 
  Sparkle,
  BookmarkPlus
} from 'lucide-react';
import { Profile, CardTemplateConfig, QrStyleConfig } from '../types';
import { compressProfileToUrl } from '../utils/urlState';
import CustomQRCode from './CustomQRCode';

interface CardPreviewProps {
  profile: Profile;
  template: CardTemplateConfig;
  className?: string;
  isViewOnly?: boolean;
  qrStyle?: QrStyleConfig;
  isFlipped?: boolean;
  onFlip?: () => void;
}

export default function CardPreview({ 
  profile, 
  template, 
  className = '', 
  isViewOnly = false, 
  qrStyle,
  isFlipped: controlledIsFlipped,
  onFlip
}: CardPreviewProps) {
  const [internalIsFlipped, setInternalIsFlipped] = useState(false);
  const isFlipped = controlledIsFlipped !== undefined ? controlledIsFlipped : internalIsFlipped;

  const handleFlip = () => {
    if (onFlip) {
      onFlip();
    } else {
      setInternalIsFlipped(!internalIsFlipped);
    }
  };

  const { colorPalette, layout, pattern, typography, templateId, industry, style } = template;

  const activeQrStyle = useMemo(() => {
    return qrStyle || {
      markerShape: 'squares' as const,
      dataShape: 'squares' as const,
      color: colorPalette.secondary,
      bgColor: '#ffffff'
    };
  }, [qrStyle, colorPalette.secondary]);

  // Compile the QR Code URL
  const customShareUrl = compressProfileToUrl(profile, templateId, activeQrStyle);


  // Formulate initial or monogram if no photo is present
  const initials = profile.name
    ? profile.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : 'ME';

  // Social Links helper
  const renderSocialIcon = (network: string, value: string) => {
    const baseClass = "p-2 rounded-lg transition-transform hover:scale-110 flex items-center justify-center ";
    const iconClass = "w-4 h-4";
    
    // Style active link button
    const stylesMap: Record<string, string> = {
      linkedin: "bg-blue-600/10 text-blue-400 hover:bg-blue-600/20",
      github: "bg-zinc-800/20 text-zinc-300 hover:bg-zinc-800/40",
      twitter: "bg-sky-500/10 text-sky-400 hover:bg-sky-500/20",
      instagram: "bg-pink-600/10 text-pink-400 hover:bg-pink-600/20",
      youtube: "bg-red-600/10 text-red-500 hover:bg-red-600/20",
    };

    const styleVal = stylesMap[network] || "bg-white/5 text-white/80 hover:bg-white/10";
    const href = network === 'github' && !value.includes('/') ? `https://github.com/${value}` : value;

    return (
      <a 
        key={network} 
        href={href.startsWith('http') ? href : `https://${href}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className={`${baseClass} ${styleVal}`}
        title={network}
      >
        {network === 'linkedin' && <Linkedin className={iconClass} />}
        {network === 'github' && <Github className={iconClass} />}
        {network === 'twitter' && <Twitter className={iconClass} />}
        {network === 'instagram' && <Instagram className={iconClass} />}
        {network === 'youtube' && <Youtube className={iconClass} />}
      </a>
    );
  };

  const activeSocials = Object.entries(profile.socials).filter(([key, val]) => {
    return val && !['customLabel', 'customUrl'].includes(key);
  });

  // Compose pattern elements
  const renderPattern = () => {
    switch (pattern) {
      case 'Mesh Gradient':
        return (
          <>
            <div 
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl opacity-40 mix-blend-screen pointer-events-none transition-colors duration-1000"
              style={{ backgroundColor: colorPalette.secondary }}
            />
            <div 
              className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full blur-xl opacity-35 mix-blend-screen pointer-events-none transition-colors duration-1000"
              style={{ backgroundColor: colorPalette.primary }}
            />
          </>
        );
      case 'Tech Grid':
        return (
          <div 
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(${colorPalette.secondary} 1px, transparent 1px), linear-gradient(90deg, ${colorPalette.secondary} 1px, transparent 1px)`,
              backgroundSize: '16px 16px'
            }}
          />
        );
      case 'Dotted Texture':
        return (
          <div 
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(${colorPalette.secondary} 1px, transparent 1px)`,
              backgroundSize: '10px 10px'
            }}
          />
        );
      case 'Radial Glow':
        return (
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${colorPalette.secondary} 0%, transparent 65%)`
            }}
          />
        );
      default:
        return null;
    }
  };

  // Profile Action Card Header label
  const industryLabel = () => {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase bg-white/10 px-2 py-0.5 rounded-full text-white/90">
        <Sparkle className="w-2.5 h-2.5" />
        {industry}
      </span>
    );
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* 3D Parallax / Flip Container */}
      <div 
        id={`card-component-${templateId}`}
        className="w-full max-w-[420px] aspect-[1.62/1] relative cursor-pointer group rounded-2xl select-none transition-all duration-500 hover:scale-[1.025] active:scale-[0.985]"
        style={{ 
          perspective: '1600px',
        }}
      >
        <div 
          onClick={handleFlip}
          className="w-full h-full relative preserve-3d cursor-pointer"
          style={{
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {/* FRONT OF THE CARD */}
          <div 
            className={`absolute inset-0 backface-hidden rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden border ${colorPalette.cardBg} ${colorPalette.border} ${colorPalette.glow} ${typography.fontClass}`}
            style={profile.customBgUrl ? { 
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${profile.customBgUrl})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center', 
              backgroundRepeat: 'no-repeat' 
            } : undefined}
          >
            {renderPattern()}

            {/* Front Header */}
            <div className="flex justify-between items-start relative z-10">
              <div className="flex flex-col gap-1">
                {industryLabel()}
                {profile.company && (
                  <p className="text-xs uppercase tracking-widest opacity-80" style={{ color: colorPalette.secondary }}>
                    {profile.company}
                  </p>
                )}
              </div>
            </div>

            {/* Front Body Layout variations */}
            <div className="relative z-10 flex-1 my-4 flex items-center">
              {layout === 'Centered Accent' ? (
                <div className="text-center w-full flex flex-col items-center">
                  {profile.avatarUrl && (
                    <img 
                      src={profile.avatarUrl} 
                      alt="Avatar" 
                      className="w-12 h-12 rounded-full object-cover mb-2 border border-white/20" 
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <h3 className={`text-xl ${typography.titleFontClass} ${colorPalette.textPrimary}`}>
                    {profile.name || 'Your Full Name'}
                  </h3>
                  <p className="text-xs font-light tracking-wide opacity-80 mt-0.5" style={{ color: colorPalette.secondary }}>
                    {profile.title || 'Your Professional Role'}
                  </p>
                </div>
              ) : layout === 'Split Row' ? (
                <div className="flex items-center justify-between w-full gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-xl md:text-2xl truncate ${typography.titleFontClass} ${colorPalette.textPrimary}`}>
                      {profile.name || 'Your Full Name'}
                    </h3>
                    <p className="text-xs font-light tracking-wide opacity-80 mt-0.5" style={{ color: colorPalette.secondary }}>
                      {profile.title || 'Your Professional Role'}
                    </p>
                  </div>
                  {profile.avatarUrl ? (
                    <img 
                      src={profile.avatarUrl} 
                      alt="Avatar" 
                      className="w-14 h-14 rounded-xl object-cover border border-white/20 shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xs font-bold font-mono shrink-0" style={{ backgroundColor: colorPalette.secondary, color: '#111827' }}>
                      {initials}
                    </div>
                  )}
                </div>
              ) : layout === 'Landscape Badge' ? (
                <div className="flex items-center gap-4 w-full">
                  <div className="w-1.5 h-12 rounded-full shrink-0" style={{ backgroundColor: colorPalette.secondary }} />
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-lg md:text-xl truncate ${typography.titleFontClass} ${colorPalette.textPrimary}`}>
                      {profile.name || 'Your Full Name'}
                    </h3>
                    <p className="text-xs font-light tracking-wide opacity-80" style={{ color: colorPalette.secondary }}>
                      {profile.title || 'Your Professional Role'}
                    </p>
                  </div>
                </div>
              ) : layout === 'Compact Minimal' ? (
                <div className="w-full">
                  <p className="text-[10px] tracking-widest opacity-60 uppercase">MeeCards cardholder</p>
                  <h3 className={`text-xl font-bold truncate ${typography.titleFontClass} ${colorPalette.textPrimary} mt-0.5`}>
                    {profile.name || 'Your Full Name'}
                  </h3>
                  <p className="text-xs font-light opacity-90 mt-0.5" style={{ color: colorPalette.secondary }}>
                    {profile.title || 'Your Professional Role'}
                  </p>
                </div>
              ) : (
                /* Standard Column Layout */
                <div className="w-full">
                  <div className="flex items-start gap-4">
                    {profile.avatarUrl && (
                      <img 
                        src={profile.avatarUrl} 
                        alt="Avatar" 
                        className="w-10 h-10 rounded-lg object-cover border border-white/20 shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-lg md:text-xl truncate ${typography.titleFontClass} ${colorPalette.textPrimary}`}>
                        {profile.name || 'Your Full Name'}
                      </h3>
                      <p className="text-xs opacity-90" style={{ color: colorPalette.secondary }}>
                        {profile.title || 'Your Professional Role'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* BACK OF THE CARD */}
          <div 
            className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-6 md:p-7 flex flex-col justify-between overflow-hidden border ${colorPalette.cardBg} ${colorPalette.border} ${colorPalette.glow} ${typography.fontClass}`}
            style={profile.customBgUrl ? { 
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${profile.customBgUrl})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center', 
              backgroundRepeat: 'no-repeat' 
            } : undefined}
          >
            {renderPattern()}

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <h4 className={`text-md font-bold truncate tracking-tight ${colorPalette.textPrimary}`}>
                  {profile.name || 'Your Name'}
                </h4>
                <p className="text-[10px] tracking-wide opacity-75" style={{ color: colorPalette.secondary }}>
                  {profile.title}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-4 my-2 flex-1">
              {/* Contact Specific details */}
              <div className={`flex-1 text-[11px] md:text-xs space-y-2 truncate opacity-90 ${colorPalette.textPrimary}`}>
                {profile.email && (
                  <div className="flex items-center gap-2 truncate">
                    <Mail className="w-3 h-3 shrink-0" style={{ color: colorPalette.secondary }} />
                    <span className="truncate">{profile.email}</span>
                  </div>
                )}
                {profile.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 shrink-0" style={{ color: colorPalette.secondary }} />
                    <span>{profile.phone}</span>
                  </div>
                )}
                {profile.website && (
                  <div className="flex items-center gap-2 truncate">
                    <Globe className="w-3 h-3 shrink-0" style={{ color: colorPalette.secondary }} />
                    <span className="truncate">{profile.website.replace(/^https?:\/\//, '')}</span>
                  </div>
                )}
                {profile.address && (
                  <div className="flex items-center gap-2 truncate">
                    <MapPin className="w-3 h-3 shrink-0" style={{ color: colorPalette.secondary }} />
                    <span className="truncate">{profile.address}</span>
                  </div>
                )}

                {/* Social media cluster */}
                {activeSocials.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeSocials.map(([net, url]) => renderSocialIcon(net, url as string))}
                  </div>
                )}
                
                {/* Custom CTA Button */}
                {profile.socials.customLabel && profile.socials.customUrl && (
                  <div className="pt-1.5">
                    <a 
                      href={profile.socials.customUrl.startsWith('http') ? profile.socials.customUrl : `https://${profile.socials.customUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all text-center hover:scale-102"
                      style={{ 
                        borderColor: `${colorPalette.secondary}40`, 
                        backgroundColor: `${colorPalette.secondary}15`,
                        color: colorPalette.secondary
                      }}
                    >
                      {profile.socials.customLabel}
                    </a>
                  </div>
                )}
              </div>

              {/* Scannable live QR Image */}
              <div className="flex flex-col items-center shrink-0 p-1.5 bg-white rounded-xl shadow-md">
                <CustomQRCode
                  value={customShareUrl}
                  size={76}
                  markerShape={activeQrStyle.markerShape}
                  dataShape={activeQrStyle.dataShape}
                  color={activeQrStyle.color}
                  bgColor={activeQrStyle.bgColor}
                  logoType={activeQrStyle.logoType}
                  avatarUrl={profile.avatarUrl}
                  userName={profile.name}
                  className="w-16 h-16 md:w-20 md:h-20"
                />
                <span className="text-[7px] text-zinc-600 font-bold uppercase tracking-wide mt-1 animate-pulse">Scan Target</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Quick Tips below Card controls */}
      {!isViewOnly && (
        <div className="w-full max-w-[420px] flex items-center justify-between mt-3 text-xs bg-slate-50 text-slate-500 py-2.5 px-4 rounded-xl border border-slate-100">
          <p className="flex items-center gap-1.5">
            <QrCode className="w-3.5 h-3.5 text-indigo-600" />
            <span>Scan QR to load details instantly!</span>
          </p>
          <button 
            onClick={handleFlip}
            className="text-[11px] font-bold text-indigo-600 select-none hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Flip Card</span>
          </button>
        </div>
      )}
    </div>
  );
}
