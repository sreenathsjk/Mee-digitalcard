import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  FileCheck, 
  RotateCcw,
  BookOpen,
  Mail,
  User,
  ListFilter,
  FileSpreadsheet as FileText
} from 'lucide-react';
import { Profile, QrStyleConfig } from './types';
import { getTemplateById } from './utils/cardTemplates';
import { decompressProfileFromUrl, compressProfileToUrl, downloadVCard } from './utils/urlState';
import { downloadCardAsPNG } from './utils/pdfGenerator';
import CardPreview from './components/CardPreview';
import TemplateSelector from './components/TemplateSelector';
import PublicCardView from './components/PublicCardView';
import QrStyleForm from './components/QrStyleForm';
import ProfileForm from './components/ProfileForm';

// Default blank profile to load on first launch
const DEFAULT_PROFILE: Profile = {
  name: '',
  title: '',
  company: '',
  email: '',
  phone: '',
  website: '',
  address: '',
  bio: '',
  avatarUrl: '',
  socials: {
    linkedin: '',
    github: '',
    twitter: '',
    instagram: '',
    youtube: '',
    customLabel: '',
    customUrl: ''
  }
};

const STORAGE_KEY_PROFILE = 'meecards_profile';
const STORAGE_KEY_TEMPLATE_ID = 'meecards_template_id';

export default function App() {
  const initialPayload = useMemo(() => {
    return decompressProfileFromUrl();
  }, []);

  const [profile, setProfile] = useState<Profile>(() => {
    return initialPayload ? initialPayload.profile : DEFAULT_PROFILE;
  });

  const [templateId, setTemplateId] = useState<number>(() => {
    return initialPayload ? initialPayload.templateId : 101;
  });

  const [viewModeActive, setViewModeActive] = useState(() => {
    return !!initialPayload;
  });

  const [copied, setCopied] = useState(false);

  const [qrStyle, setQrStyle] = useState<QrStyleConfig>(() => {
    if (initialPayload && initialPayload.qrStyle) {
      return initialPayload.qrStyle;
    }
    return {
      markerShape: 'squares',
      dataShape: 'squares',
      color: '#FF6B00',
      bgColor: '#ffffff',
      logoType: 'none'
    };
  });

  // Parse URL on render to see if this is a scannable QR landing page
  useEffect(() => {
    if (!initialPayload) {
      // Clear out any old lingering localStorage items on clean load to ensure complete blank state
      localStorage.removeItem(STORAGE_KEY_PROFILE);
      localStorage.removeItem(STORAGE_KEY_TEMPLATE_ID);
      localStorage.removeItem('meecards_qr_style');
    }
  }, [initialPayload]);

  // Sync document title to current profile name in editor workspace
  useEffect(() => {
    if (!viewModeActive) {
      document.title = profile.name 
        ? `${profile.name} - Digital Card Workspace`
        : "MeeCards - Contactless Card Creator";
    }
  }, [profile.name, viewModeActive]);

  // Save changes locally (Temporary in-memory state only - no longer persisted across refreshes)
  const handleProfileChange = (updated: Profile) => {
    setProfile(updated);
  };

  const handleQrStyleChange = (updated: QrStyleConfig) => {
    setQrStyle(updated);
  };

  const handleTemplateSelect = (id: number) => {
    setTemplateId(id);
  };

  const resetAllWorkspace = () => {
    if (window.confirm("Are you sure you want to clear all profile details and refresh to a blank workspace?")) {
      localStorage.removeItem(STORAGE_KEY_PROFILE);
      localStorage.removeItem(STORAGE_KEY_TEMPLATE_ID);
      localStorage.removeItem('meecards_qr_style');
      // Redirect to clear URL parameters/searches and refresh the website to a clean state
      window.location.href = window.location.origin + window.location.pathname;
    }
  };

  // Compile active sharing parameters
  const shareUrlString = compressProfileToUrl(profile, templateId, qrStyle);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrlString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeTemplate = getTemplateById(templateId);

  // If someone loaded the parameters from a QR Scan, show the pure presentation cardholder mode
  if (viewModeActive) {
    return (
      <PublicCardView 
        profile={profile} 
        template={activeTemplate} 
        onGoToEditor={() => {
          // Reset query strings and return to dynamic editor
          window.location.search = '';
        }}
        qrStyle={qrStyle}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#060608] text-slate-100 font-sans selection:bg-[#FF6B00] selection:text-black pb-16">
      
      {/* Sleek, Modern, Workspace Header */}
      <header className="sticky top-0 z-40 bg-[#060608]/90 backdrop-blur-md border-b border-neutral-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B00] to-amber-500 flex items-center justify-center text-black shadow-lg shadow-[#FF6B00]/10">
              <QrCode className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="text-md font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-200 uppercase leading-none">MeeCards</h1>
              <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-1">Contactless Workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetAllWorkspace}
              title="Clear all fields and restart with a clean, blank workspace"
              className="px-3.5 py-1.5 border border-neutral-800 text-neutral-400 rounded-xl text-xs font-semibold hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear & Restart</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Core Workspace split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Step 1: Edit Profile Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-900/60 pb-2">
              <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">Step 1: Edit Profile Details</span>
            </div>
            <ProfileForm profile={profile} onChange={handleProfileChange} />
          </div>

          {/* Interactive Live Presentation Mockup */}
          <div className="lg:col-span-7 space-y-6 lg:row-span-2 lg:sticky lg:top-24">
            
            <div className="flex items-center justify-between border-b border-neutral-900/60 pb-2">
              <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase font-sans">Live Template Mockup</span>
              <span className="text-[10px] font-mono tracking-widest text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/25 px-2 py-0.5 rounded-sm">Card Format # {templateId}</span>
            </div>

            <div className="bg-[#0a0a0d] border border-neutral-900 shadow-xl rounded-2xl p-6 md:p-8 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FF6B00] to-[#00C9A7] opacity-60" />
              <CardPreview profile={profile} template={activeTemplate} className="w-full" qrStyle={qrStyle} />
              
              {/* Workspace Export utilities */}
              <div className="w-full max-w-[420px] mt-6 pt-5 border-t border-neutral-900/80">
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-[#FF6B00] to-amber-500 text-black rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer hover:shadow-lg hover:shadow-[#FF6B00]/10 active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-950" />
                      <span className="text-emerald-950">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Interactive Link</span>
                    </>
                  )}
                </button>
              </div>

              {/* PNG Card Export & Sim Launcher */}
              <div className="w-full max-w-[420px] mt-4 space-y-3">
                <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest text-center">Export Layout (High-Res PNG)</div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => downloadCardAsPNG(profile, activeTemplate, qrStyle, 'front')}
                    className="py-2.5 px-3 bg-[#0a0a0d] hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white rounded-xl text-[10px] font-bold transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 uppercase tracking-wider font-mono"
                    id="download-front-png-btn"
                  >
                    <Download className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Front Side</span>
                  </button>

                  <button
                    onClick={() => downloadCardAsPNG(profile, activeTemplate, qrStyle, 'back')}
                    className="py-2.5 px-3 bg-[#0a0a0d] hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white rounded-xl text-[10px] font-bold transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 uppercase tracking-wider font-mono"
                    id="download-back-png-btn"
                  >
                    <Download className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>Back Side</span>
                  </button>
                </div>

                <a 
                  href={shareUrlString}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-neutral-950 hover:bg-neutral-900/60 border border-neutral-900 rounded-xl text-center flex items-center justify-center gap-1.5 text-xs font-bold text-neutral-300 transition"
                  id="launch-sim-link"
                >
                  <span>Launch Public Scan Link Simulation</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#00C9A7]" />
                </a>
              </div>
            </div>
          </div>

          {/* Step 2: Custom QR Code Style */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-900/60 pb-2 pt-2">
              <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">Step 2: Custom QR Code Style</span>
              <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] font-bold px-2 py-0.5 rounded-full uppercase border border-[#FF6B00]/25 font-mono">Interactive</span>
            </div>
            <QrStyleForm qrStyle={qrStyle} onChange={handleQrStyleChange} template={activeTemplate} />
          </div>
        </div>

        {/* Dynamic Card Template Database Explorer (10,000 Types Filter) */}
        <div className="mt-12 border-t border-neutral-900/80 pt-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#00C9A7]/10 text-[#00C9A7] flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-md font-extrabold tracking-tight text-white uppercase">Explore Template Library</h2>
              <p className="text-[10px] text-neutral-500 font-semibold tracking-wider uppercase">Filter 10,000 styles of digital cards mathematically customized for industries</p>
            </div>
          </div>

          {/* Full catalog component container */}
          <TemplateSelector 
            currentTemplateId={templateId} 
            onSelectTemplate={handleTemplateSelect} 
            userName={profile.name}
          />
        </div>

      </main>
    </div>
  );
}
