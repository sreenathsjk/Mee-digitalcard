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
import NfcGuide from './components/NfcGuide';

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
  customBgUrl: '',
  customBgUrlFront: '',
  customBgUrlBack: '',
  socials: {
    linkedin: '',
    facebook: '',
    twitter: '',
    instagram: '',
    youtube: '',
    customLabel: '',
    customUrl: ''
  },
  cardType: 'visiting',
  studentClass: '',
  studentSection: '',
  studentRollNo: '',
  studentBloodGroup: '',
  studentEmergencyContact: '',
  employeeId: '',
  employeeBloodGroup: '',
  employeeEmergencyContact: '',
  employeeDepartment: ''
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
      logoType: 'none',
      customLogoUrl: ''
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
              
              {/* PNG Card Export & Sim Launcher */}
              <div className="w-full max-w-[420px] mt-6 pt-5 border-t border-neutral-900/80">
                <a 
                  href={shareUrlString}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-gradient-to-r from-[#FF6B00] to-[#ff8533] hover:from-[#ff8533] hover:to-[#FF6B00] rounded-xl text-center flex items-center justify-center gap-2 text-xs font-black text-black uppercase tracking-widest shadow-lg hover:shadow-[#FF6B00]/20 active:scale-[0.98] transition-all cursor-pointer font-sans"
                  id="launch-sim-link"
                >
                  <span>Launch Public Scan Link Simulation</span>
                  <ExternalLink className="w-4 h-4 text-black animate-pulse" />
                </a>
                <p className="text-[10px] text-neutral-500 font-semibold text-center mt-2.5 uppercase tracking-wider font-mono">
                  Requires ₹199 Premium Activation to view
                </p>
              </div>
            </div>

            {/* Step-by-step physical NFC tag programming guide */}
            <NfcGuide shareUrl={shareUrlString} />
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
