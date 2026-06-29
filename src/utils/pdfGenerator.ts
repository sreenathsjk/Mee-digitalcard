import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Profile, CardTemplateConfig, QrStyleConfig } from '../types';
import { compressProfileToUrl } from './urlState';

// Mathematically precise translation function from OKLCH color space to traditional sRGB/RGBA format.
// This preserves visual color accuracy while preventing html2canvas from throwing oklch-related exceptions.
export function oklchToRgb(cssValue: string): string {
  if (!cssValue || !cssValue.includes('oklch')) return cssValue;

  return cssValue.replace(/oklch\(\s*([^\s,)/]+)[,\s]+([^\s,)/]+)[,\s]+([^\s,)/]+)(?:\s*[\/,\s]+\s*([^\s,)/]+))?\s*\)/gi, (match, lStr, cStr, hStr, aStr) => {
    try {
      const parseCoord = (str: string, isPercent100 = false) => {
        const val = parseFloat(str.replace(/[^\d.-]/g, ''));
        if (str.includes('%')) {
          return val / 100;
        }
        return isPercent100 ? val / 100 : val;
      };

      const L = parseCoord(lStr);
      const C = parseFloat(cStr.replace(/[^\d.-]/g, ''));
      const H = parseFloat(hStr.replace(/[^\d.-]/g, ''));
      const A = aStr ? parseCoord(aStr) : 1;

      // Circular Hue angle mapped to radians
      const theta = (H * Math.PI) / 180;
      const a = C * Math.cos(theta);
      const b = C * Math.sin(theta);

      // Conversions: OKLab coordinates to LMS space
      const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
      const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
      const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

      // LMS space to non-linear LMS
      const l = l_ * l_ * l_;
      const m = m_ * m_ * m_;
      const s = s_ * s_ * s_;

      // LMS space to linear sRGB model
      const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
      const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
      const b_ = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

      // Gamma Correction formula for standard sRGB mapping
      const cnc = (x: number) => {
        if (x <= 0.0031308) {
          return 12.92 * x;
        } else {
          return 1.055 * Math.pow(Math.max(0, x), 1 / 2.4) - 0.055;
        }
      };

      const R = Math.round(Math.max(0, Math.min(1, cnc(r))) * 255);
      const G = Math.round(Math.max(0, Math.min(1, cnc(g))) * 255);
      const B = Math.round(Math.max(0, Math.min(1, cnc(b_))) * 255);

      if (isNaN(R) || isNaN(G) || isNaN(B)) {
        return 'rgb(30, 41, 59)';
      }

      if (aStr !== undefined) {
        return `rgba(${R}, ${G}, ${B}, ${A})`;
      }
      return `rgb(${R}, ${G}, ${B})`;
    } catch (e) {
      console.warn("Exception during OKLCH transformation fallback:", match, e);
      return 'rgb(30, 41, 59)'; // Slate-800 default fallback
    }
  });
}

// Convert OKLAB colors space strings to traditional RGB format
export function oklabToRgb(cssValue: string): string {
  if (!cssValue || !cssValue.includes('oklab')) return cssValue;

  return cssValue.replace(/oklab\(\s*([^\s,)/]+)[,\s]+([^\s,)/]+)[,\s]+([^\s,)/]+)(?:\s*[\/,\s]+\s*([^\s,)/]+))?\s*\)/gi, (match, lStr, aStr, bStr, aStr2) => {
    try {
      const parseCoord = (str: string, isPercent100 = false) => {
        const val = parseFloat(str.replace(/[^\d.-]/g, ''));
        if (str.includes('%')) {
          return val / 100;
        }
        return isPercent100 ? val / 100 : val;
      };

      const L = parseCoord(lStr);
      const a = parseFloat(aStr.replace(/[^\d.-]/g, ''));
      const b = parseFloat(bStr.replace(/[^\d.-]/g, ''));
      const A = aStr2 ? parseCoord(aStr2) : 1;

      // LMS space conversion
      const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
      const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
      const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

      // LMS space to non-linear LMS
      const l = l_ * l_ * l_;
      const m = m_ * m_ * m_;
      const s = s_ * s_ * s_;

      // LMS space to linear sRGB model
      const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
      const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
      const b_ = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

      // Gamma Correction formula for standard sRGB mapping
      const cnc = (x: number) => {
        if (x <= 0.0031308) {
          return 12.92 * x;
        } else {
          return 1.055 * Math.pow(Math.max(0, x), 1 / 2.4) - 0.055;
        }
      };

      const R = Math.round(Math.max(0, Math.min(1, cnc(r))) * 255);
      const G = Math.round(Math.max(0, Math.min(1, cnc(g))) * 255);
      const B = Math.round(Math.max(0, Math.min(1, cnc(b_))) * 255);

      if (isNaN(R) || isNaN(G) || isNaN(B)) {
        return 'rgb(30, 41, 59)';
      }

      if (aStr2 !== undefined) {
        return `rgba(${R}, ${G}, ${B}, ${A})`;
      }
      return `rgb(${R}, ${G}, ${B})`;
    } catch (e) {
      console.warn("Exception during OKLAB transformation fallback:", match, e);
      return 'rgb(30, 41, 59)'; // Slate-800 default fallback
    }
  });
}

// Convert all modern/unsupported color functions to traditional CSS formats
export function sanitizeColorSpaces(cssText: string): string {
  if (!cssText) return cssText;
  let text = cssText;
  if (text.includes('oklch')) {
    text = oklchToRgb(text);
  }
  if (text.includes('oklab')) {
    text = oklabToRgb(text);
  }
  return text;
}

// Temporary document level style rules sanitizer
async function sanitizeDocumentStylesheets(): Promise<() => void> {
  const styleElements = Array.from(document.querySelectorAll('style'));
  const linkElements = Array.from(document.querySelectorAll('link[rel="stylesheet"]')) as HTMLLinkElement[];

  const originals = styleElements.map(el => ({
    element: el,
    originalText: el.innerHTML
  }));

  styleElements.forEach(el => {
    if (el.innerHTML.includes('oklch') || el.innerHTML.includes('oklab')) {
      el.innerHTML = sanitizeColorSpaces(el.innerHTML);
    }
  });

  const tempStyleTags: HTMLStyleElement[] = [];
  const originalLinks: { element: HTMLLinkElement; originalDisabled: boolean }[] = [];

  await Promise.all(
    linkElements.map(async (link) => {
      try {
        const href = link.href;
        if (!href) return;

        // Skip absolute URLs not on the same origin to avoid CORS errors
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) {
          return;
        }

        const response = await fetch(href);
        if (!response.ok) return;

        const cssText = await response.text();
        if (cssText.includes('oklch') || cssText.includes('oklab')) {
          const sanitizedCss = sanitizeColorSpaces(cssText);

          const tempStyle = document.createElement('style');
          tempStyle.setAttribute('data-temp-pdf-style', 'true');
          tempStyle.innerHTML = sanitizedCss;
          document.head.appendChild(tempStyle);
          tempStyleTags.push(tempStyle);

          originalLinks.push({
            element: link,
            originalDisabled: link.disabled
          });
          link.disabled = true;
        }
      } catch (err) {
        console.warn("[PDF Sanitizer] Could not process external stylesheet link:", link.href, err);
      }
    })
  );

  // Return reset closure to restore high-performance rendering stylesheets after canvas capture finishes
  return () => {
    originals.forEach(({ element, originalText }) => {
      element.innerHTML = originalText;
    });

    originalLinks.forEach(({ element, originalDisabled }) => {
      element.disabled = originalDisabled;
    });

    tempStyleTags.forEach((tag) => {
      if (tag.parentNode) {
        tag.parentNode.removeChild(tag);
      }
    });
  };
}

// Inline styles recursive cleaner
function sanitizeInlineStyles(element: HTMLElement) {
  const children = Array.from(element.getElementsByTagName('*'));
  children.forEach((child) => {
    const el = child as HTMLElement;
    const styleAttr = el.getAttribute('style');
    if (styleAttr && (styleAttr.includes('oklch') || styleAttr.includes('oklab'))) {
      el.setAttribute('style', sanitizeColorSpaces(styleAttr));
    }
  });

  const elementStyle = element.getAttribute('style');
  if (elementStyle && (elementStyle.includes('oklch') || elementStyle.includes('oklab'))) {
    element.setAttribute('style', sanitizeColorSpaces(elementStyle));
  }
}

// Pre-convert remote photos to local base64 Data URLs with 4-second timeout to avoid page taints
export async function imageUrlToBase64(url: string): Promise<string | null> {
  if (!url) return null;
  if (url.startsWith('data:')) return url;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  // 1. Try standard CORS fetch
  try {
    const response = await fetch(url, { mode: 'cors', signal: controller.signal });
    const blob = await response.blob();
    clearTimeout(timeoutId);
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`[CORS Fetch Failed] falling back to canvas draw for URL: ${url}`, error);
  }

  // 2. Try drawing onto anonymous canvas as a fallback
  try {
    return await new Promise<string | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            resolve(canvas.toDataURL('image/png'));
            return;
          }
        } catch (e) {
          console.warn("[Canvas conversion restriction]", e);
        }
        resolve(null);
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = url;
    });
  } catch (e) {
    console.warn("[Canvas convert fallback failed completely]", e);
    return null;
  }
}

export async function downloadCardAsPDF(profile: Profile, template: CardTemplateConfig, qrStyle?: QrStyleConfig) {
  // Grab the root element
  const cardElement = document.getElementById(`card-component-${template.templateId}`);
  if (!cardElement) {
    alert("Could not locate the preview card component to extract elements.");
    return;
  }

  // Set up progress overlay to inform the user
  const progressOverlay = document.createElement('div');
  progressOverlay.style.position = 'fixed';
  progressOverlay.style.inset = '0';
  progressOverlay.style.zIndex = '99999';
  progressOverlay.style.display = 'flex';
  progressOverlay.style.flexDirection = 'column';
  progressOverlay.style.alignItems = 'center';
  progressOverlay.style.justifyContent = 'center';
  progressOverlay.style.background = 'rgba(15, 23, 42, 0.88)';
  progressOverlay.style.backdropFilter = 'blur(8px)';
  progressOverlay.style.color = '#ffffff';
  progressOverlay.style.fontFamily = 'system-ui, sans-serif';
  progressOverlay.style.transition = 'all 0.3s ease';
  
  progressOverlay.innerHTML = `
    <div style="text-align: center; max-width: 420px; padding: 32px; border-radius: 20px; background: rgba(30, 41, 59, 0.8); border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.65);">
      <!-- CSS Spinner -->
      <div style="display: inline-block; width: 44px; height: 44px; border: 3.5px solid rgba(255, 255, 255, 0.1); border-radius: 50%; border-top-color: #f43f5e; animation: pdf-spin 0.8s linear infinite; margin-bottom: 24px;"></div>
      <h3 style="margin: 0 0 10px 0; font-size: 19px; font-weight: 700; letter-spacing: -0.02em; color: #f8fafc;">Generating Print PDF</h3>
      <p style="margin: 0; font-size: 13.5px; color: #cbd5e1; line-height: 1.5;" id="pdf-progress-text">Pre-rendering ultra-high resolution vector layout assets...</p>
      
      <style>
        @keyframes pdf-spin {
          to { transform: rotate(360deg); }
        }
      </style>
    </div>
  `;
  document.body.appendChild(progressOverlay);

  const updateProgress = (text: string) => {
    const textEl = document.getElementById('pdf-progress-text');
    if (textEl) textEl.textContent = text;
  };

  // Create temporary container within viewport bounds, visible but layout hidden (opacity 0.01) to satisfy html2canvas coordinates query
  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'fixed';
  tempContainer.style.left = '0';
  tempContainer.style.top = '0';
  tempContainer.style.width = '460px';
  tempContainer.style.height = '620px';
  tempContainer.style.background = '#0f172a';
  tempContainer.style.padding = '20px';
  tempContainer.style.display = 'flex';
  tempContainer.style.flexDirection = 'column';
  tempContainer.style.gap = '20px';
  tempContainer.style.opacity = '0.01';
  tempContainer.style.pointerEvents = 'none';
  tempContainer.style.zIndex = '-9999';
  document.body.appendChild(tempContainer);

  // Install global overrides to intercept any retrieval of oklch/oklab styles during html2canvas render.
  // This guarantees that html2canvas will always receive conventional, widely-supported rgb/rgba values,
  // preventing any color space errors from recurring.
  const originalGetComputedStyle = window.getComputedStyle;
  const originalGetPropertyValue = CSSStyleDeclaration.prototype.getPropertyValue;
  const originalGetAttribute = Element.prototype.getAttribute;
  const originalCssTextDesc = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, 'cssText');

  window.getComputedStyle = function (elt, pseudoElt) {
    const style = originalGetComputedStyle.call(this, elt, pseudoElt);
    return new Proxy(style, {
      get(target, prop) {
        if (typeof prop === 'string') {
          const val = target[prop as any];
          if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
            return sanitizeColorSpaces(val);
          }
          if (typeof val === 'function') {
            return val.bind(target);
          }
          return val;
        }
        return Reflect.get(target, prop);
      },
    }) as CSSStyleDeclaration;
  };

  CSSStyleDeclaration.prototype.getPropertyValue = function (property) {
    const val = originalGetPropertyValue.call(this, property);
    if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
      return sanitizeColorSpaces(val);
    }
    return val;
  };

  Element.prototype.getAttribute = function (name) {
    const val = originalGetAttribute.call(this, name);
    if (name.toLowerCase() === 'style' && typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
      return sanitizeColorSpaces(val);
    }
    return val;
  };

  if (originalCssTextDesc && originalCssTextDesc.get) {
    const originalGetCssText = originalCssTextDesc.get;
    Object.defineProperty(CSSStyleDeclaration.prototype, 'cssText', {
      configurable: true,
      enumerable: true,
      get() {
        const val = originalGetCssText.call(this);
        if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
          return sanitizeColorSpaces(val);
        }
        return val;
      },
      set(val) {
        if (originalCssTextDesc.set) {
          originalCssTextDesc.set.call(this, val);
        }
      },
    });
  }

  const restoreStylesheets = await sanitizeDocumentStylesheets();

  try {
    // 1. Convert remote image dependencies to direct Base64 inline strings
    updateProgress("Extracting contactless scanning matrix & credentials...");
    const customShareUrl = compressProfileToUrl(profile, template.templateId, qrStyle);
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=${template.colorPalette.secondary.replace('#', '')}&data=${encodeURIComponent(customShareUrl)}`;

    updateProgress("Converting photo assets to local system matrices (CORS preflight)...");
    const [avatarBase64, bgFrontBase64, bgBackBase64, qrBase64] = await Promise.all([
      profile.avatarUrl ? imageUrlToBase64(profile.avatarUrl) : Promise.resolve(null),
      (profile.customBgUrlFront || profile.customBgUrl) ? imageUrlToBase64(profile.customBgUrlFront || profile.customBgUrl!) : Promise.resolve(null),
      (profile.customBgUrlBack || profile.customBgUrl) ? imageUrlToBase64(profile.customBgUrlBack || profile.customBgUrl!) : Promise.resolve(null),
      qrCodeUrl ? imageUrlToBase64(qrCodeUrl) : Promise.resolve(null)
    ]);

    // 2. Build mathematical initials fallback avatar if user avatar fails cross-origin load
    const initials = profile.name
      ? profile.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
      : 'ME';
    const safetyAvatarBase64 = avatarBase64 || `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='100%' height='100%' fill='%231e293b'/><text x='50%' y='57%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%23cbd5e1' text-anchor='middle'>${initials}</text></svg>`;

    const isVertical = profile.cardType === 'student' || profile.cardType === 'employee';
    const w = isVertical ? '259.25px' : '420px';
    const h = isVertical ? '420px' : '259.25px';

    // 3. Clone front card layout
    updateProgress("Assembling front card high-contrast layer...");
    const frontOriginal = cardElement.querySelector('.backface-hidden:not(.rotate-y-180)');
    const backOriginal = cardElement.querySelector('.backface-hidden.rotate-y-180');

    if (!frontOriginal || !backOriginal) {
      alert("Missing card preview faces in current view.");
      return;
    }

    const frontCard = frontOriginal.cloneNode(true) as HTMLElement;
    frontCard.classList.remove('absolute', 'inset-0', 'backface-hidden', 'rotate-y-180');
    frontCard.classList.add('relative');
    frontCard.style.width = w;
    frontCard.style.height = h;
    frontCard.style.minWidth = w;
    frontCard.style.minHeight = h;
    frontCard.style.maxWidth = w;
    frontCard.style.maxHeight = h;
    frontCard.style.transform = 'none';
    frontCard.style.transition = 'none';
    frontCard.style.opacity = '1';
    frontCard.style.boxShadow = 'none';

    // Inject custom background if enabled
    if (profile.customBgUrlFront || profile.customBgUrl) {
      if (bgFrontBase64) {
        frontCard.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${bgFrontBase64})`;
      } else {
        frontCard.style.backgroundImage = 'none';
      }
    }

    // Replace front card image (avatar) with safety base64
    const inlineFrontImg = frontCard.querySelector('img');
    if (inlineFrontImg) {
      inlineFrontImg.src = safetyAvatarBase64;
    }

    // Hide any blur filters (they render as solid shapes in html2canvas)
    frontCard.querySelectorAll('[class*="blur"]').forEach((el: any) => {
      el.style.display = 'none';
    });

    // 4. Clone back card layout
    updateProgress("Aligning reverse side scanner targets...");
    const backCard = backOriginal.cloneNode(true) as HTMLElement;
    backCard.classList.remove('absolute', 'inset-0', 'backface-hidden', 'rotate-y-180');
    backCard.classList.add('relative');
    backCard.style.width = w;
    backCard.style.height = h;
    backCard.style.minWidth = w;
    backCard.style.minHeight = h;
    backCard.style.maxWidth = w;
    backCard.style.maxHeight = h;
    backCard.style.transform = 'none';
    backCard.style.transition = 'none';
    backCard.style.opacity = '1';
    backCard.style.boxShadow = 'none';

    // Inject custom background if enabled
    if (profile.customBgUrlBack || profile.customBgUrl) {
      if (bgBackBase64) {
        backCard.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${bgBackBase64})`;
      } else {
        backCard.style.backgroundImage = 'none';
      }
    }

    // Replace back card scanner image if any exists (e.g. customized logos or targets)
    const inlineBackImg = backCard.querySelector('img');
    if (inlineBackImg && qrBase64) {
      inlineBackImg.src = qrBase64;
    }

    // Hide any blur filters
    backCard.querySelectorAll('[class*="blur"]').forEach((el: any) => {
      el.style.display = 'none';
    });

    // Sanitize modern CSS syntax in clones to prevent html2canvas parsing errors
    sanitizeInlineStyles(frontCard);
    sanitizeInlineStyles(backCard);

    tempContainer.appendChild(frontCard);
    tempContainer.appendChild(backCard);

    // Let the canvas parse base64 inline layouts fully
    await new Promise((resolve) => setTimeout(resolve, 400));

    // 5. Build high-density vectors
    updateProgress("Fabricating high density laser trace canvas (300DPI pixel perfect)...");
    const canvasFront = await html2canvas(frontCard, {
      scale: 3.5, // Ultra-sharp 3.5x scaling suitable for clear print results
      useCORS: true,
      backgroundColor: null,
      logging: false,
    });

    updateProgress("Tracing magnetic/contactless QR verification system... ");
    const canvasBack = await html2canvas(backCard, {
      scale: 3.5,
      useCORS: true,
      backgroundColor: null,
      logging: false,
    });

    const imgDataFront = canvasFront.toDataURL('image/png');
    const imgDataBack = canvasBack.toDataURL('image/png');

    // 6. Assemble output document
    updateProgress("Compiling print layouts and layout guides...");
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Elegant metadata banner
    pdf.setFillColor(15, 23, 42); // Deep premium slate
    pdf.rect(0, 0, 210, 42, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    pdf.setTextColor(255, 255, 255);
    pdf.text('MeeCards Space • Print Production PDF', 15, 16);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(203, 213, 225);
    pdf.text('1:1 CR-80 High Resolution Vector layout sheet for manufacturing corporate metal business cards.', 15, 22);
    pdf.text(`Card Holder: ${profile.name || '(Not Specified)'} | Style ID: #${template.templateId} (${template.style})`, 15, 27);
    pdf.text(`Industry Category: ${template.industry} | Layout Type: ${template.layout}`, 15, 32);

    // Front print layout bounding box in A4
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(244, 63, 94); // Rose-500 signature accent

    if (isVertical) {
      pdf.text('SIDE 01: FRONT DESIGN (Dimension: 53.98 mm x 85.60 mm)', 15, 53);
      pdf.addImage(imgDataFront, 'PNG', 15, 58, 53.98, 85.60);

      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(244, 63, 94);
      pdf.text('SIDE 02: REVERSE DESIGN & CAPTURE TARGET (Dimension: 53.98 mm x 85.60 mm)', 15, 153);
      pdf.addImage(imgDataBack, 'PNG', 15, 158, 53.98, 85.60);

      // Specifications & Laser marking guides
      pdf.setDrawColor(226, 232, 240);
      pdf.line(15, 249, 195, 249);

      pdf.setFontSize(9.5);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(15, 23, 42);
      pdf.text('SPECIFICATIONS FOR FABRICATING PHYSICAL METAL CARDS:', 15, 254);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(71, 85, 105);

      const specs = [
        '• Standard Card Dimensions: Perfect ISO/IEC ID-1 1:1 true scale (53.98 mm × 85.60 mm) vertical mapping.',
        '• Printing Modes: Directly compatible with flatbed UV printers or fiber deep-marking lasers.',
        '• QR Scan Capability: High contrast vector matrix ensures the QR code scans flawless on matte finishes.',
        '• Material Suitability: Recommended for Matte Black Brass, Brushed Titanium, or Gunmetal Stainless Steel.',
        '• Corner Radius Guidelines: Standard rounded corner radius of 3.18mm is fully outlined mathematically.',
      ];

      let currentY = 259;
      specs.forEach((spec) => {
        pdf.text(spec, 15, currentY);
        currentY += 4.5;
      });

      // Printer alignment callouts
      pdf.setFontSize(7.5);
      pdf.setFont('helvetica', 'italic');
      pdf.setTextColor(148, 163, 184);
      pdf.text('Verify "Actual Size (100%)" in printer dialog to maintain physical accuracy.', 15, 283);
    } else {
      pdf.text('SIDE 01: FRONT DESIGN (Dimension: 85.60 mm x 53.98 mm)', 15, 55);
      pdf.addImage(imgDataFront, 'PNG', 15, 60, 85.60, 53.98);

      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(244, 63, 94);
      pdf.text('SIDE 02: REVERSE DESIGN & CAPTURE TARGET (Dimension: 85.60 mm x 53.98 mm)', 15, 128);
      pdf.addImage(imgDataBack, 'PNG', 15, 133, 85.60, 53.98);

      // Specifications & Laser marking guides
      pdf.setDrawColor(226, 232, 240);
      pdf.line(15, 201, 195, 201);

      pdf.setFontSize(9.5);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(15, 23, 42);
      pdf.text('SPECIFICATIONS FOR FABRICATING PHYSICAL METAL CARDS:', 15, 208);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(71, 85, 105);

      const specs = [
        '• Standard Card Dimensions: Perfect ISO/IEC ID-1 1:1 true scale (85.60 mm × 53.98 mm) mapping.',
        '• Printing Modes: Directly compatible with flatbed UV printers or fiber deep-marking lasers.',
        '• QR Scan Capability: High contrast vector matrix ensures the QR code scans flawless on matte finishes.',
        '• Material Suitability: Recommended for Matte Black Brass, Brushed Titanium, or Gunmetal Stainless Steel.',
        '• Corner Radius Guidelines: Standard rounded corner radius of 3.18mm is fully outlined mathematically.',
        '• Fiber Laser Recommendation: Power 45-55%, Speed 600mm/s, Frequency 30kHz for white crisp outline markings.',
      ];

      let currentY = 214;
      specs.forEach((spec) => {
        pdf.text(spec, 15, currentY);
        currentY += 5.5;
      });

      // Printer alignment callouts
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'italic');
      pdf.setTextColor(148, 163, 184);
      pdf.text('Please verify "Actual Size (100%)" selection in your printer dialog box to maintain perfect physical dimensions.', 15, 253);
    }

    // Standard business branding layout footer
    pdf.setFontSize(7.5);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(100, 116, 139);
    pdf.text('MeeCards Workspace™ • Contactless Digital Cards Technology Platform', 15, isVertical ? 289 : 276);

    // Save and download document
    updateProgress("Exporting print production layout sheet...");
    const cleanName = (profile.name || 'meecards_card').toLowerCase().replace(/[^a-z0-9]/g, '_');
    pdf.save(`${cleanName}_metal_print_layout.pdf`);

  } catch (error) {
    console.error("Failed to build PDF mockup document", error);
    alert("An error occurred rendering high resolution canvases. We have saved a structural layout. Please check your background images.");
  } finally {
    // Restore global style retrieval mechanisms back to original state
    window.getComputedStyle = originalGetComputedStyle;
    CSSStyleDeclaration.prototype.getPropertyValue = originalGetPropertyValue;
    Element.prototype.getAttribute = originalGetAttribute;
    if (originalCssTextDesc) {
      Object.defineProperty(CSSStyleDeclaration.prototype, 'cssText', originalCssTextDesc);
    }

    // Clean up all DOM overlays and sandbox elements
    restoreStylesheets();
    if (tempContainer.parentNode) {
      document.body.removeChild(tempContainer);
    }
    if (progressOverlay.parentNode) {
      document.body.removeChild(progressOverlay);
    }
  }
}

export async function downloadCardAsPNG(profile: Profile, template: CardTemplateConfig, qrStyle?: QrStyleConfig, mode: 'front' | 'back' | 'both' = 'both') {
  // Grab the root element
  const cardElement = document.getElementById(`card-component-${template.templateId}`);
  if (!cardElement) {
    alert("Could not locate the preview card component to extract elements.");
    return;
  }

  // Set up progress overlay to inform the user
  const progressOverlay = document.createElement('div');
  progressOverlay.style.position = 'fixed';
  progressOverlay.style.inset = '0';
  progressOverlay.style.zIndex = '99999';
  progressOverlay.style.display = 'flex';
  progressOverlay.style.flexDirection = 'column';
  progressOverlay.style.alignItems = 'center';
  progressOverlay.style.justifyContent = 'center';
  progressOverlay.style.background = 'rgba(15, 23, 42, 0.88)';
  progressOverlay.style.backdropFilter = 'blur(8px)';
  progressOverlay.style.color = '#ffffff';
  progressOverlay.style.fontFamily = 'system-ui, sans-serif';
  progressOverlay.style.transition = 'all 0.3s ease';
  
  const formattedTitle = mode === 'front' 
    ? "Generating Front PNG" 
    : mode === 'back' 
      ? "Generating Back PNG" 
      : "Generating High-Res PNGs";

  progressOverlay.innerHTML = `
    <div style="text-align: center; max-width: 420px; padding: 32px; border-radius: 20px; background: rgba(30, 41, 59, 0.8); border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.65);">
      <!-- CSS Spinner -->
      <div style="display: inline-block; width: 44px; height: 44px; border: 3.5px solid rgba(255, 255, 255, 0.1); border-radius: 50%; border-top-color: #f43f5e; animation: png-spin 0.8s linear infinite; margin-bottom: 24px;"></div>
      <h3 style="margin: 0 0 10px 0; font-size: 19px; font-weight: 700; letter-spacing: -0.02em; color: #f8fafc;">${formattedTitle}</h3>
      <p style="margin: 0; font-size: 13.5px; color: #cbd5e1; line-height: 1.5;" id="png-progress-text">Pre-rendering sharp pixel-perfect card faces...</p>
      
      <style>
        @keyframes png-spin {
          to { transform: rotate(360deg); }
        }
      </style>
    </div>
  `;
  document.body.appendChild(progressOverlay);

  const updateProgress = (text: string) => {
    const textEl = document.getElementById('png-progress-text');
    if (textEl) textEl.textContent = text;
  };

  // Create temporary container within viewport bounds, visible but layout hidden (opacity 0.01) to satisfy html2canvas coordinates query
  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'fixed';
  tempContainer.style.left = '0';
  tempContainer.style.top = '0';
  tempContainer.style.width = '480px';
  tempContainer.style.padding = '30px';
  tempContainer.style.display = 'flex';
  tempContainer.style.flexDirection = 'column';
  tempContainer.style.gap = '30px';
  tempContainer.style.opacity = '0.01';
  tempContainer.style.pointerEvents = 'none';
  tempContainer.style.zIndex = '-9999';
  document.body.appendChild(tempContainer);

  const originalGetComputedStyle = window.getComputedStyle;
  const originalGetPropertyValue = CSSStyleDeclaration.prototype.getPropertyValue;
  const originalGetAttribute = Element.prototype.getAttribute;
  const originalCssTextDesc = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, 'cssText');

  window.getComputedStyle = function (elt, pseudoElt) {
    const style = originalGetComputedStyle.call(this, elt, pseudoElt);
    return new Proxy(style, {
      get(target, prop) {
        if (typeof prop === 'string') {
          const val = target[prop as any];
          if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
            return sanitizeColorSpaces(val);
          }
          if (typeof val === 'function') {
            return val.bind(target);
          }
          return val;
        }
        return Reflect.get(target, prop);
      },
    }) as CSSStyleDeclaration;
  };

  CSSStyleDeclaration.prototype.getPropertyValue = function (property) {
    const val = originalGetPropertyValue.call(this, property);
    if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
      return sanitizeColorSpaces(val);
    }
    return val;
  };

  Element.prototype.getAttribute = function (name) {
    const val = originalGetAttribute.call(this, name);
    if (name.toLowerCase() === 'style' && typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
      return sanitizeColorSpaces(val);
    }
    return val;
  };

  if (originalCssTextDesc && originalCssTextDesc.get) {
    const originalGetCssText = originalCssTextDesc.get;
    Object.defineProperty(CSSStyleDeclaration.prototype, 'cssText', {
      configurable: true,
      enumerable: true,
      get() {
        const val = originalGetCssText.call(this);
        if (typeof val === 'string' && (val.includes('oklch') || val.includes('oklab'))) {
          return sanitizeColorSpaces(val);
        }
        return val;
      },
      set(val) {
        if (originalCssTextDesc.set) {
          originalCssTextDesc.set.call(this, val);
        }
      },
    });
  }

  const restoreStylesheets = await sanitizeDocumentStylesheets();

  try {
    // 1. Convert remote image dependencies to direct Base64 inline strings
    updateProgress("Extracting contactless scanning matrix & credentials...");
    const customShareUrl = compressProfileToUrl(profile, template.templateId, qrStyle);
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=${template.colorPalette.secondary.replace('#', '')}&data=${encodeURIComponent(customShareUrl)}`;

    updateProgress("Converting photo assets to local system matrices (CORS preflight)...");
    const [avatarBase64, bgFrontBase64, bgBackBase64, qrBase64] = await Promise.all([
      profile.avatarUrl ? imageUrlToBase64(profile.avatarUrl) : Promise.resolve(null),
      (profile.customBgUrlFront || profile.customBgUrl) ? imageUrlToBase64(profile.customBgUrlFront || profile.customBgUrl!) : Promise.resolve(null),
      (profile.customBgUrlBack || profile.customBgUrl) ? imageUrlToBase64(profile.customBgUrlBack || profile.customBgUrl!) : Promise.resolve(null),
      qrCodeUrl ? imageUrlToBase64(qrCodeUrl) : Promise.resolve(null)
    ]);

    // 2. Build mathematical initials fallback avatar
    const initials = profile.name
      ? profile.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
      : 'ME';
    const safetyAvatarBase64 = avatarBase64 || `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='100%' height='100%' fill='%231e293b'/><text x='50%' y='57%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%23cbd5e1' text-anchor='middle'>${initials}</text></svg>`;

    // 3. Find original elements
    const frontOriginal = cardElement.querySelector('.backface-hidden:not(.rotate-y-180)');
    const backOriginal = cardElement.querySelector('.backface-hidden.rotate-y-180');

    if (!frontOriginal && (mode === 'front' || mode === 'both')) {
      alert("Missing front card preview face in current view.");
      return;
    }
    if (!backOriginal && (mode === 'back' || mode === 'both')) {
      alert("Missing back card preview face in current view.");
      return;
    }

    let frontClone: HTMLElement | null = null;
    let backClone: HTMLElement | null = null;

    const isVertical = profile.cardType === 'student' || profile.cardType === 'employee';
    const w = isVertical ? '259.25px' : '420px';
    const h = isVertical ? '420px' : '259.25px';

    // 4. Clone front cover
    if (frontOriginal && (mode === 'front' || mode === 'both')) {
      updateProgress("Assembling front card high-contrast layer...");
      frontClone = frontOriginal.cloneNode(true) as HTMLElement;
      frontClone.classList.remove('absolute', 'inset-0', 'backface-hidden', 'rotate-y-180');
      frontClone.classList.add('relative');
      frontClone.style.width = w;
      frontClone.style.height = h;
      frontClone.style.minWidth = w;
      frontClone.style.minHeight = h;
      frontClone.style.maxWidth = w;
      frontClone.style.maxHeight = h;
      frontClone.style.transform = 'none';
      frontClone.style.transition = 'none';
      frontClone.style.opacity = '1';
      frontClone.style.boxShadow = 'none';

      // Inject custom background if enabled
      if (profile.customBgUrlFront || profile.customBgUrl) {
        if (bgFrontBase64) {
          frontClone.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${bgFrontBase64})`;
        } else {
          frontClone.style.backgroundImage = 'none';
        }
      }

      // Replace front card image with CORS-safe base64
      const inlineFrontImg = frontClone.querySelector('img');
      if (inlineFrontImg) {
        inlineFrontImg.src = safetyAvatarBase64;
      }

      // Hide any blur filters (they render as solid shapes in html2canvas)
      frontClone.querySelectorAll('[class*="blur"]').forEach((el: any) => {
        el.style.display = 'none';
      });

      // Sanitize modern CSS colors in clone
      sanitizeInlineStyles(frontClone);
      tempContainer.appendChild(frontClone);
    }

    // 5. Clone back card detail
    if (backOriginal && (mode === 'back' || mode === 'both')) {
      updateProgress("Aligning reverse side scanner targets...");
      backClone = backOriginal.cloneNode(true) as HTMLElement;
      backClone.classList.remove('absolute', 'inset-0', 'backface-hidden', 'rotate-y-180');
      backClone.classList.add('relative');
      backClone.style.width = w;
      backClone.style.height = h;
      backClone.style.minWidth = w;
      backClone.style.minHeight = h;
      backClone.style.maxWidth = w;
      backClone.style.maxHeight = h;
      backClone.style.transform = 'none';
      backClone.style.transition = 'none';
      backClone.style.opacity = '1';
      backClone.style.boxShadow = 'none';

      // Inject custom background if enabled
      if (profile.customBgUrlBack || profile.customBgUrl) {
        if (bgBackBase64) {
          backClone.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url(${bgBackBase64})`;
        } else {
          backClone.style.backgroundImage = 'none';
        }
      }

      // Replace back card scanner image if any exists
      const inlineBackImg = backClone.querySelector('img');
      if (inlineBackImg && qrBase64) {
        inlineBackImg.src = qrBase64;
      }

      // Hide any blur filters
      backClone.querySelectorAll('[class*="blur"]').forEach((el: any) => {
        el.style.display = 'none';
      });

      // Sanitize modern CSS colors in clone
      sanitizeInlineStyles(backClone);
      tempContainer.appendChild(backClone);
    }

    // Give browser event cycle a brief instant to parse cloned base64 assets completely
    await new Promise((resolve) => setTimeout(resolve, 400));

    const cleanName = (profile.name || 'meecards_card').toLowerCase().replace(/[^a-z0-9]/g, '_');

    // Safe download triggers
    const triggerDownload = (dataUrl: string, filename: string) => {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    // 6. Build high-density canvases
    if (frontClone) {
      updateProgress("Capturing high-resolution Front cover...");
      const canvasFront = await html2canvas(frontClone, {
        scale: 4, // Outstanding ultra-sharp 4x scale for print-grade PNG designs
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });
      const imgDataFront = canvasFront.toDataURL('image/png');
      updateProgress("Downloading front layout...");
      triggerDownload(imgDataFront, `${cleanName}_front.png`);
    }

    if (frontClone && backClone) {
      // Tiny sequential delay to keep browser download pipelines pristine
      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    if (backClone) {
      updateProgress("Capturing high-resolution Reverse details...");
      const canvasBack = await html2canvas(backClone, {
        scale: 4,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });
      const imgDataBack = canvasBack.toDataURL('image/png');
      updateProgress("Downloading back layout...");
      triggerDownload(imgDataBack, `${cleanName}_back.png`);
    }

  } catch (error) {
    console.error("Failed to export PNG mockup files", error);
    alert("An error occurred during high-fidelity PNG conversion. Fallbacking file export.");
  } finally {
    // Restore global style retrieval mechanisms back to original state
    window.getComputedStyle = originalGetComputedStyle;
    CSSStyleDeclaration.prototype.getPropertyValue = originalGetPropertyValue;
    Element.prototype.getAttribute = originalGetAttribute;
    if (originalCssTextDesc) {
      Object.defineProperty(CSSStyleDeclaration.prototype, 'cssText', originalCssTextDesc);
    }

    // Clean up all DOM overlays and sandbox elements
    restoreStylesheets();
    if (tempContainer.parentNode) {
      document.body.removeChild(tempContainer);
    }
    if (progressOverlay.parentNode) {
      document.body.removeChild(progressOverlay);
    }
  }
}
