import React, { useState } from 'react';
import { 
  User, 
  Briefcase, 
  Building, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  MessageSquare, 
  Upload, 
  Linkedin, 
  Github, 
  Twitter, 
  Instagram, 
  Youtube, 
  Link2,
  Image,
  Sparkles
} from 'lucide-react';
import { Profile } from '../types';

interface ProfileFormProps {
  profile: Profile;
  onChange: (updatedProfile: Profile) => void;
}

export default function ProfileForm({ profile, onChange }: ProfileFormProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'socials'>('general');

  const handleChange = (field: keyof Profile, value: any) => {
    onChange({
      ...profile,
      [field]: value
    });
  };

  const handleSocialChange = (key: string, value: string) => {
    onChange({
      ...profile,
      socials: {
        ...profile.socials,
        [key]: value
      }
    });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('avatarUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    document.getElementById('avatar-upload-input')?.click();
  };

  return (
    <div className="bg-[#0a0a0d] border border-neutral-900 rounded-2xl shadow-2xl p-5 md:p-6 space-y-6">
      {/* Tab Navigation */}
      <div className="flex border-b border-neutral-900/60 pb-3 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('general')}
          className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeTab === 'general'
              ? 'bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25'
              : 'text-neutral-500 hover:text-white hover:bg-neutral-950/40 border border-transparent'
          }`}
        >
          General
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('contact')}
          className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeTab === 'contact'
              ? 'bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25'
              : 'text-neutral-500 hover:text-white hover:bg-neutral-950/40 border border-transparent'
          }`}
        >
          Contact
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('socials')}
          className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeTab === 'socials'
              ? 'bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25'
              : 'text-neutral-500 hover:text-white hover:bg-neutral-950/40 border border-transparent'
          }`}
        >
          Socials
        </button>
      </div>

      {/* Tab Contents */}
      <div className="space-y-4">
        {activeTab === 'general' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Avatar Upload */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Profile Photo
              </label>
              <div className="flex items-center gap-4">
                <div 
                  onClick={triggerFileUpload}
                  className="w-16 h-16 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer hover:border-neutral-700 transition relative group shrink-0"
                >
                  {profile.avatarUrl ? (
                    <>
                      <img 
                        src={profile.avatarUrl} 
                        alt="Profile avatar" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                        <Upload className="w-4 h-4 text-white" />
                      </div>
                    </>
                  ) : (
                    <Image className="w-6 h-6 text-neutral-600" />
                  )}
                  <input 
                    id="avatar-upload-input"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <input 
                    type="text"
                    value={profile.avatarUrl}
                    onChange={(e) => handleChange('avatarUrl', e.target.value)}
                    placeholder="Or paste image URL directly..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs font-mono text-white focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={triggerFileUpload}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-855 text-[10px] font-bold uppercase text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Upload File
                    </button>
                    {profile.avatarUrl && (
                      <button
                        type="button"
                        onClick={() => handleChange('avatarUrl', '')}
                        className="px-3 py-1 bg-transparent hover:bg-neutral-900 text-[10px] font-bold uppercase text-red-400 hover:text-red-300 rounded-lg transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Full Name <span className="text-[#FF6B00]">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="e.g. Saffron Patil"
                  required
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Title / Role */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Professional Role <span className="text-[#FF6B00]">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Briefcase className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={profile.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="e.g. Lead UI Designer"
                  required
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Company */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Company / Label
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Building className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={profile.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  placeholder="e.g. MeeCards Media"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Bio / Quote Statement
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <textarea
                  value={profile.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  placeholder="A brief text about who you are, your services or goals..."
                  rows={3}
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="e.g. saffron@meecards.in"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Website */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Website Hub Link
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Globe className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={profile.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                  placeholder="e.g. meecards.in"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Location Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={profile.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="e.g. Indiranagar, Bengaluru, KA"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'socials' && (
          <div className="space-y-4 animate-fadeIn">
            {/* LinkedIn */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                LinkedIn
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Linkedin className="w-4 h-4 text-sky-400" />
                </span>
                <input
                  type="text"
                  value={profile.socials.linkedin || ''}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/username"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* GitHub */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                GitHub
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Github className="w-4 h-4 text-purple-400" />
                </span>
                <input
                  type="text"
                  value={profile.socials.github || ''}
                  onChange={(e) => handleSocialChange('github', e.target.value)}
                  placeholder="github.com/username"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Twitter */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Twitter / X
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Twitter className="w-4 h-4 text-sky-300" />
                </span>
                <input
                  type="text"
                  value={profile.socials.twitter || ''}
                  onChange={(e) => handleSocialChange('twitter', e.target.value)}
                  placeholder="twitter.com/username"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Instagram */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Instagram
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Instagram className="w-4 h-4 text-pink-400" />
                </span>
                <input
                  type="text"
                  value={profile.socials.instagram || ''}
                  onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  placeholder="instagram.com/username"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                />
              </div>
            </div>

            {/* Custom Link Section */}
            <div className="pt-2 border-t border-neutral-900/60 space-y-3">
              <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider font-mono block">
                Custom CTA Button
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500 font-mono uppercase block">
                    Button Text
                  </label>
                  <input
                    type="text"
                    value={profile.socials.customLabel || ''}
                    onChange={(e) => handleSocialChange('customLabel', e.target.value)}
                    placeholder="e.g. My Portfolio"
                    className="w-full px-3 py-1.5 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500 font-mono uppercase block">
                    Target URL
                  </label>
                  <input
                    type="text"
                    value={profile.socials.customUrl || ''}
                    onChange={(e) => handleSocialChange('customUrl', e.target.value)}
                    placeholder="e.g. https://portfolio.com"
                    className="w-full px-3 py-1.5 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00]"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
