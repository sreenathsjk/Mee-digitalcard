import React, { useState } from 'react';
import { 
  Smartphone, 
  Cpu, 
  Download, 
  Copy, 
  Check, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink,
  Info
} from 'lucide-react';

interface NfcGuideProps {
  shareUrl: string;
}

export default function NfcGuide({ shareUrl }: NfcGuideProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-[#0a0a0d] border border-neutral-900 rounded-2xl shadow-xl p-5 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-neutral-900 pb-4">
        <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00]">
          <Cpu className="w-5.5 h-5.5 animate-pulse" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
            Program Your Physical NFC Card
          </h3>
          <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-0.5">
            Tap-To-Share Workspace Integration
          </p>
        </div>
      </div>

      {/* Target URL Quick Copy Card */}
      <div className="bg-neutral-950/60 border border-neutral-900 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">
            Your Card Target Link
          </span>
          <span className="text-[9px] bg-[#00C9A7]/10 text-[#00C9A7] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-mono">
            HTTPS URI format
          </span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="flex-1 px-3 py-2 bg-neutral-950 border border-neutral-900 rounded-lg text-xs font-mono text-[#00C9A7] select-all focus:outline-hidden"
          />
          <button
            type="button"
            onClick={handleCopy}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              copied 
                ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400' 
                : 'bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00] hover:bg-[#FF6B00]/25'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Flow Stepper */}
      <div className="space-y-4">
        <h4 className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          Step-by-Step Programming Guide
        </h4>

        <div className="relative border-l border-neutral-900 pl-4 ml-2 space-y-6">
          {/* Step 1 */}
          <div className="relative">
            <span className="absolute -left-6.5 top-0.5 w-5 h-5 rounded-full bg-neutral-950 border border-neutral-800 text-[#FF6B00] flex items-center justify-center text-[10px] font-black font-mono">
              1
            </span>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white font-sans flex items-center gap-1.5">
                Download an NFC Writer App
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Install <strong className="text-white">NFC Tools</strong> (available free on both iOS App Store & Google Play Store). It is the industry standard for configuring contactless NFC products.
              </p>
              <div className="flex gap-2 pt-1">
                <a 
                  href="https://apps.apple.com/us/app/nfc-tools/id1252445569" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-1 bg-neutral-950 border border-neutral-900 rounded-md text-[9px] font-bold text-neutral-400 hover:text-white transition cursor-pointer font-mono uppercase"
                >
                  <Smartphone className="w-3 h-3 text-[#FF6B00]" />
                  <span>iOS App Store</span>
                </a>
                <a 
                  href="https://play.google.com/store/apps/details?id=com.wakdev.wdnfc" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-1 bg-neutral-950 border border-neutral-900 rounded-md text-[9px] font-bold text-neutral-400 hover:text-white transition cursor-pointer font-mono uppercase"
                >
                  <Smartphone className="w-3 h-3 text-[#FF6B00]" />
                  <span>Google Play</span>
                </a>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <span className="absolute -left-6.5 top-0.5 w-5 h-5 rounded-full bg-neutral-950 border border-neutral-800 text-[#FF6B00] flex items-center justify-center text-[10px] font-black font-mono">
              2
            </span>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white font-sans">
                Create a "URL / URI" Record
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Open NFC Tools, navigate to the <strong className="text-white">Write</strong> tab, select <strong className="text-white">Add a record</strong>, and choose <strong className="text-white">URL / URI</strong> from the menu options.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <span className="absolute -left-6.5 top-0.5 w-5 h-5 rounded-full bg-neutral-950 border border-neutral-800 text-[#FF6B00] flex items-center justify-center text-[10px] font-black font-mono">
              3
            </span>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white font-sans">
                Paste & Format URL
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Paste your copied target link from above into the URL field. Make sure to remove any duplicate <code className="text-[#00C9A7] font-mono font-bold bg-neutral-950 px-1 py-0.5 rounded border border-neutral-900">https://</code> prefix from the text input field if the app auto-selects the protocol.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="relative">
            <span className="absolute -left-6.5 top-0.5 w-5 h-5 rounded-full bg-neutral-950 border border-neutral-800 text-[#FF6B00] flex items-center justify-center text-[10px] font-black font-mono">
              4
            </span>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white font-sans">
                Write & Tap to Program
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Tap the <strong className="text-white">Write</strong> button in the app. Bring your physical NFC tag close to your phone's antenna (typically located on the top back corner for iPhones, or the middle center back for Androids) until you hear a success confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hardware specs & Recommendations */}
      <div className="bg-[#FF6B00]/5 border border-[#FF6B00]/10 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center gap-2 text-[#FF6B00]">
          <Info className="w-4 h-4 shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-widest font-mono">
            NFC Chip Compatibility Advice
          </span>
        </div>
        <p className="text-[10.5px] text-neutral-400 leading-relaxed">
          For business cards and smart badges, we recommend purchasing <strong className="text-white">NTAG213</strong> or <strong className="text-white">NTAG215</strong> chips (stickers or PVC cards). They offer broad compatibility, fast response rates, and do not require any app to be opened on the receiver's phone. Just tap to prompt the web card instantly.
        </p>
      </div>
    </div>
  );
}
