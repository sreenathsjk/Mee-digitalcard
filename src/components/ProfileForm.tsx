import React, { useState, useMemo } from 'react';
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
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Link2,
  Image,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  GraduationCap,
  IdCard
} from 'lucide-react';
import { Profile } from '../types';

interface ProfileFormProps {
  profile: Profile;
  onChange: (updatedProfile: Profile) => void;
}

export default function ProfileForm({ profile, onChange }: ProfileFormProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'socials'>('general');
  const [showMissingFields, setShowMissingFields] = useState(false);

  // Define trackable fields with tabs dynamically based on cardType
  const trackableFields = useMemo(() => {
    const cardType = profile.cardType || 'visiting';
    const baseFields = [
      { key: 'name', label: 'Full Name', value: profile.name, tab: 'general' as const },
      { key: 'avatarUrl', label: 'Profile Photo', value: profile.avatarUrl, tab: 'general' as const },
      { key: 'phone', label: 'Phone Number', value: profile.phone, tab: 'contact' as const },
      { key: 'email', label: 'Email Address', value: profile.email, tab: 'contact' as const },
    ];

    if (cardType === 'visiting') {
      return [
        ...baseFields,
        { key: 'title', label: 'Professional Role', value: profile.title, tab: 'general' as const },
        { key: 'company', label: 'Company / Label', value: profile.company, tab: 'general' as const },
        { key: 'bio', label: 'Short Bio', value: profile.bio, tab: 'general' as const },
        { key: 'website', label: 'Website Hub Link', value: profile.website, tab: 'contact' as const },
        { key: 'address', label: 'Location Address', value: profile.address, tab: 'contact' as const },
        { 
          key: 'socials', 
          label: 'Social Link', 
          value: profile.socials ? Object.entries(profile.socials).some(([k, v]) => k !== 'customLabel' && v && v.trim() !== '') : false,
          tab: 'socials' as const
        }
      ];
    } else if (cardType === 'student') {
      return [
        ...baseFields,
        { key: 'company', label: 'School / Institution Name', value: profile.company, tab: 'general' as const },
        { key: 'studentClass', label: 'Class / Course', value: profile.studentClass, tab: 'general' as const },
        { key: 'studentRollNo', label: 'Roll No / Admission No', value: profile.studentRollNo, tab: 'general' as const },
        { key: 'studentSection', label: 'Section / Branch', value: profile.studentSection, tab: 'general' as const },
        { key: 'studentBloodGroup', label: 'Blood Group', value: profile.studentBloodGroup, tab: 'general' as const },
        { key: 'studentEmergencyContact', label: 'Emergency Contact No', value: profile.studentEmergencyContact, tab: 'general' as const },
      ];
    } else { // employee / office id
      return [
        ...baseFields,
        { key: 'company', label: 'Company / Office Name', value: profile.company, tab: 'general' as const },
        { key: 'title', label: 'Job Role / Designation', value: profile.title, tab: 'general' as const },
        { key: 'employeeId', label: 'Employee ID / Code', value: profile.employeeId, tab: 'general' as const },
        { key: 'employeeDepartment', label: 'Department / Team', value: profile.employeeDepartment, tab: 'general' as const },
        { key: 'employeeBloodGroup', label: 'Blood Group', value: profile.employeeBloodGroup, tab: 'general' as const },
        { key: 'employeeEmergencyContact', label: 'Emergency Contact No', value: profile.employeeEmergencyContact, tab: 'general' as const },
      ];
    }
  }, [profile]);

  const missingFields = trackableFields.filter(f => {
    if (typeof f.value === 'boolean') return !f.value;
    return !f.value || f.value.toString().trim() === '';
  });

  const completedCount = trackableFields.length - missingFields.length;
  const percentage = Math.round((completedCount / trackableFields.length) * 100);

  const getEncouragement = () => {
    if (percentage === 100) {
      return {
        title: 'Profile 100% Complete! 👑',
        desc: 'Stellar work! Your digital card is fully packed and ready to share.',
        color: 'text-emerald-400',
        barColor: 'bg-emerald-500'
      };
    }
    if (percentage >= 80) {
      return {
        title: 'Almost there! 🔥',
        desc: 'Just a few final touches to unlock your ultimate MeeCard potential.',
        color: 'text-orange-400',
        barColor: 'bg-[#FF6B00]'
      };
    }
    if (percentage >= 40) {
      return {
        title: 'Growing strong! ✨',
        desc: 'Adding contact details and social connections builds credibility.',
        color: 'text-yellow-400',
        barColor: 'bg-[#FF6B00]'
      };
    }
    return {
      title: "Let's start building! 🚀",
      desc: 'Complete key fields to optimize your card for sharing.',
      color: 'text-neutral-400',
      barColor: 'bg-[#FF6B00]'
    };
  };

  const encouragement = getEncouragement();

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

  const handleBgFrontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('customBgUrlFront', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBgBackUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('customBgUrlBack', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    document.getElementById('avatar-upload-input')?.click();
  };

  const triggerBgFrontUpload = () => {
    document.getElementById('bg-front-upload-input')?.click();
  };

  const triggerBgBackUpload = () => {
    document.getElementById('bg-back-upload-input')?.click();
  };

  return (
    <div className="bg-[#0a0a0d] border border-neutral-900 rounded-2xl shadow-2xl p-5 md:p-6 space-y-6">
      {/* Profile Completion Progress Tracker */}
      <div className="bg-neutral-950/40 border border-neutral-900/80 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00]">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h4 className={`text-xs font-bold tracking-wide font-sans ${encouragement.color}`}>
                {encouragement.title}
              </h4>
              <p className="text-[10px] text-neutral-500 leading-relaxed max-w-[280px] sm:max-w-md">
                {encouragement.desc}
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-lg font-extrabold text-white font-mono tracking-tight">{percentage}%</span>
            <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest font-mono">
              {completedCount}/{trackableFields.length} Filled
            </p>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-neutral-900 rounded-full overflow-hidden relative">
            <div 
              className={`h-full ${encouragement.barColor} rounded-full transition-all duration-700 ease-out relative`}
              style={{ width: `${percentage}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
            </div>
          </div>
        </div>

        {/* Missing Fields Dropdown Toggle */}
        {missingFields.length > 0 && (
          <div className="pt-1 border-t border-neutral-900/60">
            <button
              type="button"
              onClick={() => setShowMissingFields(!showMissingFields)}
              className="flex items-center gap-1.5 text-[10px] font-bold text-[#FF6B00] hover:text-[#ff8533] transition-colors uppercase tracking-wider font-mono cursor-pointer"
            >
              <span>{showMissingFields ? 'Hide' : 'Show'} missing fields ({missingFields.length})</span>
              {showMissingFields ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showMissingFields && (
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5 animate-fadeIn">
                {missingFields.map((field) => (
                  <button
                    key={field.key}
                    type="button"
                    onClick={() => setActiveTab(field.tab)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-950 border border-neutral-900 hover:border-[#FF6B00]/40 hover:bg-neutral-900/30 text-left transition-all duration-200 cursor-pointer group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover:bg-[#FF6B00] shrink-0" />
                    <span className="text-[9px] font-medium text-neutral-400 group-hover:text-white truncate">
                      {field.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Select Card Format Type */}
      <div className="space-y-2 pt-1">
        <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
          Select Card Format Type
        </label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-neutral-950 border border-neutral-900/60 rounded-xl">
          <button
            type="button"
            onClick={() => handleChange('cardType', 'visiting')}
            className={`py-2 px-1 rounded-lg text-[10.5px] font-bold font-mono uppercase tracking-tight flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              (profile.cardType || 'visiting') === 'visiting'
                ? 'bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FF6B00]'
                : 'bg-transparent border border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Digital Card</span>
          </button>
          <button
            type="button"
            onClick={() => handleChange('cardType', 'student')}
            className={`py-2 px-1 rounded-lg text-[10.5px] font-bold font-mono uppercase tracking-tight flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              profile.cardType === 'student'
                ? 'bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FF6B00]'
                : 'bg-transparent border border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student ID</span>
          </button>
          <button
            type="button"
            onClick={() => handleChange('cardType', 'employee')}
            className={`py-2 px-1 rounded-lg text-[10.5px] font-bold font-mono uppercase tracking-tight flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              profile.cardType === 'employee'
                ? 'bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FF6B00]'
                : 'bg-transparent border border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <IdCard className="w-3.5 h-3.5" />
            <span>Office ID</span>
          </button>
        </div>
      </div>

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

            {/* Conditional Form Fields based on Card Type */}
            {(!profile.cardType || profile.cardType === 'visiting') && (
              <>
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
              </>
            )}

            {profile.cardType === 'student' && (
              <>
                {/* Student Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Student Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* School / Institution Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    School / Institution Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <Building className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="e.g. Stanford University"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Class / Course */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Class / Course <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.studentClass || ''}
                      onChange={(e) => handleChange('studentClass', e.target.value)}
                      placeholder="e.g. B.Tech Computer Science"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Roll No & Section */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Roll / Adm No. <span className="text-[#FF6B00]">*</span>
                    </label>
                    <input
                      type="text"
                      value={profile.studentRollNo || ''}
                      onChange={(e) => handleChange('studentRollNo', e.target.value)}
                      placeholder="e.g. 2026CS101"
                      required
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Section / Branch
                    </label>
                    <input
                      type="text"
                      value={profile.studentSection || ''}
                      onChange={(e) => handleChange('studentSection', e.target.value)}
                      placeholder="e.g. Section B"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Blood Group & Emergency Contact */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Blood Group
                    </label>
                    <input
                      type="text"
                      value={profile.studentBloodGroup || ''}
                      onChange={(e) => handleChange('studentBloodGroup', e.target.value)}
                      placeholder="e.g. O+"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Emergency Contact No
                    </label>
                    <input
                      type="tel"
                      value={profile.studentEmergencyContact || ''}
                      onChange={(e) => handleChange('studentEmergencyContact', e.target.value)}
                      placeholder="e.g. +91 98765 43211"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Motto */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Motto / Short Quote
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => handleChange('bio', e.target.value)}
                      placeholder="e.g. Continuous learning is the minimum requirement for success."
                      rows={2}
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 resize-none"
                    />
                  </div>
                </div>
              </>
            )}

            {profile.cardType === 'employee' && (
              <>
                {/* Employee Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Employee Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g. Rohan Nair"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Company / Office Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <Building className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="e.g. Google India"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Job Title / Role */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Job Title / Role <span className="text-[#FF6B00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="e.g. Senior Software Engineer"
                      required
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Employee ID & Department */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Employee ID <span className="text-[#FF6B00]">*</span>
                    </label>
                    <input
                      type="text"
                      value={profile.employeeId || ''}
                      onChange={(e) => handleChange('employeeId', e.target.value)}
                      placeholder="e.g. EMP-99812"
                      required
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Department / Team
                    </label>
                    <input
                      type="text"
                      value={profile.employeeDepartment || ''}
                      onChange={(e) => handleChange('employeeDepartment', e.target.value)}
                      placeholder="e.g. Infrastructure"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Blood Group & Emergency Contact */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Blood Group
                    </label>
                    <input
                      type="text"
                      value={profile.employeeBloodGroup || ''}
                      onChange={(e) => handleChange('employeeBloodGroup', e.target.value)}
                      placeholder="e.g. A+"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                      Emergency Contact No
                    </label>
                    <input
                      type="tel"
                      value={profile.employeeEmergencyContact || ''}
                      onChange={(e) => handleChange('employeeEmergencyContact', e.target.value)}
                      placeholder="e.g. +91 98765 43212"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                    />
                  </div>
                </div>

                {/* Professional Motto */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                    Professional Motto / Bio
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => handleChange('bio', e.target.value)}
                      placeholder="A short motto or bio statement..."
                      rows={2}
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 resize-none"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Front Card Background */}
            <div className="space-y-2 pt-2 border-t border-neutral-900/60">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Front Card Custom Background Image
              </label>
              <div className="flex items-center gap-4">
                <div 
                  onClick={triggerBgFrontUpload}
                  className="w-16 h-16 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer hover:border-neutral-700 transition relative group shrink-0"
                >
                  {profile.customBgUrlFront ? (
                    <>
                      <img 
                        src={profile.customBgUrlFront} 
                        alt="Front Card Background" 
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
                    id="bg-front-upload-input"
                    type="file"
                    accept="image/*"
                    onChange={handleBgFrontUpload}
                    className="hidden"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <input 
                    type="text"
                    value={profile.customBgUrlFront || ''}
                    onChange={(e) => handleChange('customBgUrlFront', e.target.value)}
                    placeholder="Or paste front background image URL directly..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs font-mono text-white focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={triggerBgFrontUpload}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-855 text-[10px] font-bold uppercase text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Upload File
                    </button>
                    {profile.customBgUrlFront && (
                      <button
                        type="button"
                        onClick={() => handleChange('customBgUrlFront', '')}
                        className="px-3 py-1 bg-transparent hover:bg-neutral-900 text-[10px] font-bold uppercase text-red-400 hover:text-red-300 rounded-lg transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Back Card Background */}
            <div className="space-y-2 pt-2 border-t border-neutral-900/60">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Back Card Custom Background Image
              </label>
              <div className="flex items-center gap-4">
                <div 
                  onClick={triggerBgBackUpload}
                  className="w-16 h-16 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer hover:border-neutral-700 transition relative group shrink-0"
                >
                  {profile.customBgUrlBack ? (
                    <>
                      <img 
                        src={profile.customBgUrlBack} 
                        alt="Back Card Background" 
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
                    id="bg-back-upload-input"
                    type="file"
                    accept="image/*"
                    onChange={handleBgBackUpload}
                    className="hidden"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <input 
                    type="text"
                    value={profile.customBgUrlBack || ''}
                    onChange={(e) => handleChange('customBgUrlBack', e.target.value)}
                    placeholder="Or paste back background image URL directly..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-855 rounded-xl text-xs font-mono text-white focus:outline-hidden focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={triggerBgBackUpload}
                      className="px-3 py-1 bg-neutral-900 hover:bg-neutral-855 text-[10px] font-bold uppercase text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Upload File
                    </button>
                    {profile.customBgUrlBack && (
                      <button
                        type="button"
                        onClick={() => handleChange('customBgUrlBack', '')}
                        className="px-3 py-1 bg-transparent hover:bg-neutral-900 text-[10px] font-bold uppercase text-red-400 hover:text-red-300 rounded-lg transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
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

            {/* Facebook */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                Facebook
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-500">
                  <Facebook className="w-4 h-4 text-blue-500" />
                </span>
                <input
                  type="text"
                  value={profile.socials.facebook || ''}
                  onChange={(e) => handleSocialChange('facebook', e.target.value)}
                  placeholder="facebook.com/username"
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
