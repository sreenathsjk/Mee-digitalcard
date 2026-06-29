import { Profile, QrStyleConfig } from '../types';

/**
 * Compresses profile + template ID into compact query parameters for the QR code URL.
 */
export function compressProfileToUrl(profile: Profile, templateId: number, qrStyle?: QrStyleConfig): string {
  const url = new URL(window.location.href.split('?')[0]);
  
  url.searchParams.set('v', '1'); // Version indicator
  url.searchParams.set('tid', templateId.toString());
  
  if (profile.name) url.searchParams.set('n', profile.name);
  if (profile.title) url.searchParams.set('t', profile.title);
  if (profile.company) url.searchParams.set('c', profile.company);
  if (profile.email) url.searchParams.set('e', profile.email);
  if (profile.phone) url.searchParams.set('p', profile.phone);
  if (profile.website) url.searchParams.set('w', profile.website);
  if (profile.address) url.searchParams.set('a', profile.address);
  if (profile.bio) url.searchParams.set('b', profile.bio);
  if (profile.avatarUrl) {
    if (!profile.avatarUrl.startsWith('data:')) {
      url.searchParams.set('av', profile.avatarUrl);
    } else {
      url.searchParams.set('av', 'custom_base64');
    }
  }

  if (profile.customBgUrl) {
    if (!profile.customBgUrl.startsWith('data:')) {
      url.searchParams.set('bg', profile.customBgUrl);
    } else {
      url.searchParams.set('bg', 'custom_base64');
    }
  }

  if (profile.customBgUrlFront) {
    if (!profile.customBgUrlFront.startsWith('data:')) {
      url.searchParams.set('bgf', profile.customBgUrlFront);
    } else {
      url.searchParams.set('bgf', 'custom_base64');
    }
  }

  if (profile.customBgUrlBack) {
    if (!profile.customBgUrlBack.startsWith('data:')) {
      url.searchParams.set('bgb', profile.customBgUrlBack);
    } else {
      url.searchParams.set('bgb', 'custom_base64');
    }
  }

  // Socials
  if (profile.socials.linkedin) url.searchParams.set('li', profile.socials.linkedin);
  if (profile.socials.facebook) url.searchParams.set('fb', profile.socials.facebook);
  if (profile.socials.twitter) url.searchParams.set('tw', profile.socials.twitter);
  if (profile.socials.instagram) url.searchParams.set('ig', profile.socials.instagram);
  if (profile.socials.youtube) url.searchParams.set('yt', profile.socials.youtube);
  if (profile.socials.customLabel) url.searchParams.set('cl', profile.socials.customLabel);
  if (profile.socials.customUrl) url.searchParams.set('cu', profile.socials.customUrl);

  // ID Card Fields
  if (profile.cardType) url.searchParams.set('ct', profile.cardType);
  if (profile.studentClass) url.searchParams.set('sc', profile.studentClass);
  if (profile.studentSection) url.searchParams.set('ss', profile.studentSection);
  if (profile.studentRollNo) url.searchParams.set('sr', profile.studentRollNo);
  if (profile.studentBloodGroup) url.searchParams.set('sbg', profile.studentBloodGroup);
  if (profile.studentEmergencyContact) url.searchParams.set('sec', profile.studentEmergencyContact);
  if (profile.employeeId) url.searchParams.set('ei', profile.employeeId);
  if (profile.employeeBloodGroup) url.searchParams.set('ebg', profile.employeeBloodGroup);
  if (profile.employeeEmergencyContact) url.searchParams.set('eec', profile.employeeEmergencyContact);
  if (profile.employeeDepartment) url.searchParams.set('ed', profile.employeeDepartment);

  // QR Style parameters
  if (qrStyle) {
    if (qrStyle.markerShape) url.searchParams.set('qms', qrStyle.markerShape);
    if (qrStyle.dataShape) url.searchParams.set('qds', qrStyle.dataShape);
    if (qrStyle.color) url.searchParams.set('qc', qrStyle.color.replace('#', ''));
    if (qrStyle.bgColor) {
      const bg = qrStyle.bgColor;
      url.searchParams.set('qbg', bg === 'transparent' ? 'transparent' : bg.replace('#', ''));
    }
  }

  return url.toString();
}

/**
 * Decodes compressed query params back into a structured Profile and templateId.
 */
export function decompressProfileFromUrl(): { profile: Profile; templateId: number; qrStyle?: QrStyleConfig } | null {
  const searchParams = new URLSearchParams(window.location.search);
  const isViewMode = searchParams.get('v') === '1';
  
  if (!isViewMode) return null;

  const templateId = parseInt(searchParams.get('tid') || '1', 10);

  const profile: Profile = {
    name: searchParams.get('n') || '',
    title: searchParams.get('t') || '',
    company: searchParams.get('c') || '',
    email: searchParams.get('e') || '',
    phone: searchParams.get('p') || '',
    website: searchParams.get('w') || '',
    address: searchParams.get('a') || '',
    bio: searchParams.get('b') || '',
    avatarUrl: searchParams.get('av') || '',
    customBgUrl: searchParams.get('bg') || '',
    customBgUrlFront: searchParams.get('bgf') || '',
    customBgUrlBack: searchParams.get('bgb') || '',
    socials: {
      linkedin: searchParams.get('li') || undefined,
      facebook: (searchParams.get('fb') || searchParams.get('gh')) || undefined,
      twitter: searchParams.get('tw') || undefined,
      instagram: searchParams.get('ig') || undefined,
      youtube: searchParams.get('yt') || undefined,
      customLabel: searchParams.get('cl') || undefined,
      customUrl: searchParams.get('cu') || undefined,
    },
    cardType: (searchParams.get('ct') as 'visiting' | 'student' | 'employee') || 'visiting',
    studentClass: searchParams.get('sc') || '',
    studentSection: searchParams.get('ss') || '',
    studentRollNo: searchParams.get('sr') || '',
    studentBloodGroup: searchParams.get('sbg') || '',
    studentEmergencyContact: searchParams.get('sec') || '',
    employeeId: searchParams.get('ei') || '',
    employeeBloodGroup: searchParams.get('ebg') || '',
    employeeEmergencyContact: searchParams.get('eec') || '',
    employeeDepartment: searchParams.get('ed') || ''
  };

  // Extract QR Style
  const qms = searchParams.get('qms') as "squares" | "rounded" | "dots" | null;
  const qds = searchParams.get('qds') as "squares" | "rounded" | "dots" | null;
  const qc = searchParams.get('qc');
  const qbg = searchParams.get('qbg');

  const qrStyle: QrStyleConfig = {
    markerShape: qms || 'squares',
    dataShape: qds || 'squares',
    color: qc ? `#${qc}` : '#4f46e5',
    bgColor: qbg === 'transparent' ? 'transparent' : (qbg ? `#${qbg}` : '#ffffff')
  };

  return { profile, templateId, qrStyle };
}

/**
 * Helper to download contact as standard vCard (.vcf)
 */
export function generateVCard(profile: Profile): string {
  const cleanField = (s?: string) => (s || '').replace(/[,;:]/g, '\\$&');
  
  const vcard = 
`BEGIN:VCARD
VERSION:3.0
N:${cleanField(profile.name)};;;;
FN:${cleanField(profile.name)}
ORG:${cleanField(profile.company)}
TITLE:${cleanField(profile.title)}
TEL;TYPE=CELL,VOICE:${cleanField(profile.phone)}
EMAIL;TYPE=PREF,INTERNET:${cleanField(profile.email)}
URL:${cleanField(profile.website)}
ADR;TYPE=WORK:;;${cleanField(profile.address)};;;;
NOTE:${cleanField(profile.bio)}
END:VCARD`;

  return `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
}
export function downloadVCard(profile: Profile) {
  const vcardContent = generateVCard(profile);
  const downloadLink = document.createElement('a');
  downloadLink.href = vcardContent;
  downloadLink.download = `${profile.name.replace(/\s+/g, '_') || 'contact'}.vcf`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}
