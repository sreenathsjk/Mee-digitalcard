import React, { useState, useMemo } from 'react';
import { 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  QrCode, 
  RefreshCw,
  Linkedin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Sparkle,
  BookmarkPlus,
  GraduationCap,
  IdCard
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
      facebook: "bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20",
      twitter: "bg-sky-500/10 text-sky-400 hover:bg-sky-500/20",
      instagram: "bg-pink-600/10 text-pink-400 hover:bg-pink-600/20",
      youtube: "bg-red-600/10 text-red-500 hover:bg-red-600/20",
    };

    const styleVal = stylesMap[network] || "bg-white/5 text-white/80 hover:bg-white/10";
    const href = network === 'facebook' && !value.includes('/') ? `https://facebook.com/${value}` : value;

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
        {network === 'facebook' && <Facebook className={iconClass} />}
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

  const isVertical = profile.cardType === 'student' || profile.cardType === 'employee';

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* 3D Parallax / Flip Container */}
      <div 
        id={`card-component-${templateId}`}
        className={`w-full relative cursor-pointer group rounded-2xl select-none transition-all duration-500 hover:scale-[1.025] active:scale-[0.985] ${
          isVertical ? 'max-w-[285px] aspect-[1/1.58]' : 'max-w-[420px] aspect-[1.62/1]'
        }`}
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
            style={(profile.customBgUrlFront || profile.customBgUrl) ? { 
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${profile.customBgUrlFront || profile.customBgUrl})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center', 
              backgroundRepeat: 'no-repeat' 
            } : undefined}
          >
            {renderPattern()}
 
            {profile.cardType === 'student' ? (
              <div className="flex flex-col h-full justify-between relative z-10">
                {/* ID Header Bar */}
                <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: `${colorPalette.secondary}30` }}>
                  <div className="flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 shrink-0 animate-bounce" style={{ color: colorPalette.secondary }} />
                    <span className="text-[8.5px] font-mono tracking-wider font-extrabold uppercase text-white bg-neutral-900/80 px-1.5 py-0.5 rounded border border-neutral-800">
                      STUDENT ID
                    </span>
                  </div>
                  <span className="text-[9px] font-bold font-sans truncate max-w-[130px] text-right text-white/90">
                    {profile.company || 'School/College Name'}
                  </span>
                </div>

                {/* ID Body */}
                <div className="flex flex-col items-center gap-3 py-1 flex-1 justify-center">
                  {/* Photo Frame */}
                  <div className="shrink-0 flex flex-col items-center gap-1">
                    {profile.avatarUrl ? (
                      <img 
                        src={profile.avatarUrl} 
                        alt="Student" 
                        className="w-20 h-20 object-cover rounded-xl border-2" 
                        style={{ borderColor: colorPalette.secondary }}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl border-2 flex items-center justify-center text-lg font-mono font-bold" style={{ borderColor: colorPalette.secondary, backgroundColor: `${colorPalette.secondary}20`, color: colorPalette.secondary }}>
                        {initials}
                      </div>
                    )}
                    <span className="text-[7px] font-mono uppercase tracking-widest text-neutral-400 font-bold">PHOTO ID</span>
                  </div>

                  {/* Student Details Column */}
                  <div className="w-full text-center space-y-1">
                    <h3 className={`text-sm md:text-base font-extrabold truncate tracking-tight ${colorPalette.textPrimary}`}>
                      {profile.name || 'Student Full Name'}
                    </h3>
                    
                    <div className="flex flex-col items-center gap-0.5 text-[9.5px] font-mono text-neutral-300">
                      <div className="flex items-center justify-center gap-1 w-full max-w-[180px]">
                        <span className="text-neutral-500 text-[8px] font-bold uppercase w-11 text-right">Class:</span>
                        <span className="truncate text-white font-sans font-medium text-left flex-1">{profile.studentClass || 'Not Specified'}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 w-full max-w-[180px]">
                        <span className="text-neutral-500 text-[8px] font-bold uppercase w-11 text-right">Roll No:</span>
                        <span className="truncate text-white font-sans font-medium text-left flex-1">{profile.studentRollNo || 'Not Specified'}</span>
                      </div>
                      {(profile.studentSection || profile.studentBloodGroup) && (
                        <div className="flex items-center justify-center gap-3">
                          {profile.studentSection && (
                            <div className="flex items-center gap-1">
                              <span className="text-neutral-500 text-[8px] font-bold uppercase">Sec:</span>
                              <span className="text-white font-sans font-medium">{profile.studentSection}</span>
                            </div>
                          )}
                          {profile.studentBloodGroup && (
                            <div className="flex items-center gap-1">
                              <span className="text-neutral-500 text-[8px] font-bold uppercase">Blood:</span>
                              <span className="text-white font-sans font-medium">{profile.studentBloodGroup}</span>
                            </div>
                          )}
                        </div>
                      )}
                      {profile.studentEmergencyContact && (
                        <div className="flex items-center justify-center gap-1 w-full max-w-[180px]">
                          <span className="text-neutral-500 text-[8px] font-bold uppercase w-11 text-right">Emergency:</span>
                          <span className="text-white font-medium text-left flex-1">{profile.studentEmergencyContact}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Quote or Banner */}
                {profile.bio ? (
                  <p className="text-[8px] italic text-neutral-400 border-t pt-1 line-clamp-1 text-center" style={{ borderColor: `${colorPalette.secondary}15` }}>
                    "{profile.bio}"
                  </p>
                ) : (
                  <div className="h-1 w-full rounded-full" style={{ background: `linear-gradient(90deg, ${colorPalette.primary}, ${colorPalette.secondary})` }} />
                )}
              </div>
            ) : profile.cardType === 'employee' ? (
              <div className="flex flex-col h-full justify-between relative z-10">
                {/* ID Header Bar */}
                <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: `${colorPalette.secondary}30` }}>
                  <div className="flex items-center gap-1">
                    <IdCard className="w-3.5 h-3.5 shrink-0 animate-bounce" style={{ color: colorPalette.secondary }} />
                    <span className="text-[8.5px] font-mono tracking-wider font-extrabold uppercase text-white bg-neutral-900/80 px-1.5 py-0.5 rounded border border-neutral-800">
                      EMPLOYEE ID
                    </span>
                  </div>
                  <span className="text-[9px] font-bold font-sans truncate max-w-[130px] text-right text-white/90">
                    {profile.company || 'Company / Office Name'}
                  </span>
                </div>

                {/* ID Body */}
                <div className="flex flex-col items-center gap-3 py-1 flex-1 justify-center">
                  {/* Photo Frame */}
                  <div className="shrink-0 flex flex-col items-center gap-1">
                    {profile.avatarUrl ? (
                      <img 
                        src={profile.avatarUrl} 
                        alt="Employee" 
                        className="w-20 h-20 object-cover rounded-xl border-2" 
                        style={{ borderColor: colorPalette.secondary }}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl border-2 flex items-center justify-center text-lg font-mono font-bold" style={{ borderColor: colorPalette.secondary, backgroundColor: `${colorPalette.secondary}20`, color: colorPalette.secondary }}>
                        {initials}
                      </div>
                    )}
                    <span className="text-[7px] font-mono uppercase tracking-widest text-neutral-400 font-bold">PHOTO ID</span>
                  </div>

                  {/* Employee Details Column */}
                  <div className="w-full text-center space-y-0.5">
                    <h3 className={`text-sm md:text-base font-extrabold truncate tracking-tight ${colorPalette.textPrimary}`}>
                      {profile.name || 'Employee Full Name'}
                    </h3>
                    <p className="text-[10px] font-bold tracking-wide -mt-0.5" style={{ color: colorPalette.secondary }}>
                      {profile.title || 'Job Role / Title'}
                    </p>
                    
                    <div className="flex flex-col items-center gap-0.5 text-[9.5px] font-mono text-neutral-300 pt-1">
                      <div className="flex items-center justify-center gap-1 w-full max-w-[180px]">
                        <span className="text-neutral-500 text-[8px] font-bold uppercase w-11 text-right">Emp Code:</span>
                        <span className="truncate text-white font-sans font-medium text-left flex-1">{profile.employeeId || 'Not Specified'}</span>
                      </div>
                      {profile.employeeDepartment && (
                        <div className="flex items-center justify-center gap-1 w-full max-w-[180px]">
                          <span className="text-neutral-500 text-[8px] font-bold uppercase w-11 text-right">Dept:</span>
                          <span className="truncate text-white font-sans font-medium text-left flex-1">{profile.employeeDepartment}</span>
                        </div>
                      )}
                      {(profile.employeeBloodGroup || profile.employeeEmergencyContact) && (
                        <div className="flex items-center justify-center gap-3">
                          {profile.employeeBloodGroup && (
                            <div className="flex items-center gap-1">
                              <span className="text-neutral-500 text-[8px] font-bold uppercase">Blood:</span>
                              <span className="text-white font-sans font-medium">{profile.employeeBloodGroup}</span>
                            </div>
                          )}
                          {profile.employeeEmergencyContact && (
                            <div className="flex items-center gap-1">
                              <span className="text-neutral-500 text-[8px] font-bold uppercase">Emg:</span>
                              <span className="text-white font-medium">{profile.employeeEmergencyContact}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Quote or Banner */}
                {profile.bio ? (
                  <p className="text-[8px] italic text-neutral-400 border-t pt-1 line-clamp-1 text-center" style={{ borderColor: `${colorPalette.secondary}15` }}>
                    "{profile.bio}"
                  </p>
                ) : (
                  <div className="h-1 w-full rounded-full" style={{ background: `linear-gradient(90deg, ${colorPalette.primary}, ${colorPalette.secondary})` }} />
                )}
              </div>
            ) : (
              <>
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
              </>
            )}

          </div>

          {/* BACK OF THE CARD */}
          <div 
            className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-6 md:p-7 flex flex-col justify-between overflow-hidden border ${colorPalette.cardBg} ${colorPalette.border} ${colorPalette.glow} ${typography.fontClass}`}
            style={(profile.customBgUrlBack || profile.customBgUrl) ? { 
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${profile.customBgUrlBack || profile.customBgUrl})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center', 
              backgroundRepeat: 'no-repeat' 
            } : undefined}
          >
            {renderPattern()}

            {isVertical ? (
              <div className="flex flex-col h-full justify-between relative z-10">
                {/* Header info */}
                <div className="text-center border-b pb-1.5" style={{ borderColor: `${colorPalette.secondary}30` }}>
                  <h4 className={`text-sm font-bold truncate tracking-tight ${colorPalette.textPrimary}`}>
                    {profile.name || 'Your Name'}
                  </h4>
                  <p className="text-[9px] tracking-widest font-mono uppercase opacity-75 mt-0.5" style={{ color: colorPalette.secondary }}>
                    {profile.cardType === 'student' ? 'STUDENT ID' : 'EMPLOYEE ID'}
                  </p>
                </div>

                {/* Mid portion with QR and instruction stacked */}
                <div className="flex flex-col items-center justify-center flex-1 py-2 gap-2">
                  {/* Scannable live QR Image */}
                  <div className="flex flex-col items-center shrink-0 p-1.5 bg-white rounded-xl shadow-md">
                    <CustomQRCode
                      value={customShareUrl}
                      size={70}
                      markerShape={activeQrStyle.markerShape}
                      dataShape={activeQrStyle.dataShape}
                      color={activeQrStyle.color}
                      bgColor={activeQrStyle.bgColor}
                      logoType={activeQrStyle.logoType}
                      avatarUrl={profile.avatarUrl}
                      userName={profile.name}
                      customLogoUrl={activeQrStyle.customLogoUrl}
                      className="w-16 h-16"
                    />
                    <span className="text-[6.5px] text-zinc-600 font-bold uppercase tracking-wide mt-1 animate-pulse">Scan Target</span>
                  </div>

                  {/* Return instruction if ID Card */}
                  <div className="text-[8.5px] text-center text-neutral-400 bg-neutral-900/60 border border-neutral-800 px-2 py-0.5 rounded-md w-full max-w-[180px] truncate">
                    If found, return to: <span className="font-bold text-white block truncate">{profile.company || 'Issuer'}</span>
                  </div>
                </div>

                {/* Bottom Contact Specific details */}
                <div className={`text-[10px] space-y-1 opacity-90 px-1 pt-1.5 border-t border-white/5 flex flex-col items-center w-full min-w-0 ${colorPalette.textPrimary}`}>
                  {profile.email && (
                    <div className="flex items-center gap-1.5 truncate max-w-full justify-center">
                      <Mail className="w-2.5 h-2.5 shrink-0" style={{ color: colorPalette.secondary }} />
                      <span className="truncate">{profile.email}</span>
                    </div>
                  )}
                  {profile.phone && (
                    <div className="flex items-center gap-1.5 justify-center">
                      <Phone className="w-2.5 h-2.5 shrink-0" style={{ color: colorPalette.secondary }} />
                      <span>{profile.phone}</span>
                    </div>
                  )}
                  {profile.website && (
                    <div className="flex items-center gap-1.5 truncate max-w-full justify-center">
                      <Globe className="w-2.5 h-2.5 shrink-0" style={{ color: colorPalette.secondary }} />
                      <span className="truncate">{profile.website.replace(/^https?:\/\//, '')}</span>
                    </div>
                  )}
                  {/* Social media cluster */}
                  {activeSocials.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1 justify-center max-w-full">
                      {activeSocials.slice(0, 4).map(([net, url]) => renderSocialIcon(net, url as string))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <h4 className={`text-md font-bold truncate tracking-tight ${colorPalette.textPrimary}`}>
                      {profile.name || 'Your Name'}
                    </h4>
                    <p className="text-[10px] tracking-widest font-mono uppercase opacity-75" style={{ color: colorPalette.secondary }}>
                      {profile.cardType === 'student' ? 'STUDENT ID' : profile.cardType === 'employee' ? 'OFFICE ID' : (profile.title || 'DIGITAL CARD')}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4 my-2 flex-1">
                  {/* Contact Specific details */}
                  <div className={`flex-1 text-[11px] md:text-xs space-y-2 truncate opacity-90 ${colorPalette.textPrimary}`}>
                    {(profile.cardType === 'student' || profile.cardType === 'employee') && (
                      <div className="text-[9px] text-neutral-400 border-b border-white/5 pb-1.5 mb-1.5 italic truncate">
                        If found, return to: <span className="font-bold text-white not-italic">{profile.company || 'Issuer'}</span>
                      </div>
                    )}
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
                      customLogoUrl={activeQrStyle.customLogoUrl}
                      className="w-16 h-16 md:w-20 md:h-20"
                    />
                    <span className="text-[7px] text-zinc-600 font-bold uppercase tracking-wide mt-1 animate-pulse">Scan Target</span>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>

      {/* Quick Tips below Card controls */}
      {!isViewOnly && (
        <div className={`w-full flex items-center justify-between mt-3 text-xs bg-slate-50 text-slate-500 py-2.5 px-4 rounded-xl border border-slate-100 ${
          isVertical ? 'max-w-[285px]' : 'max-w-[420px]'
        }`}>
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
