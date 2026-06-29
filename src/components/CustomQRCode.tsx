import React, { useMemo } from 'react';
import QRCode from 'qrcode';

interface CustomQRCodeProps {
  value: string;
  size?: number;
  markerShape?: 'squares' | 'rounded' | 'dots';
  dataShape?: 'squares' | 'rounded' | 'dots';
  color?: string;
  bgColor?: string;
  className?: string;
  logoType?: 'none' | 'avatar' | 'brand' | 'image';
  avatarUrl?: string;
  userName?: string;
  customLogoUrl?: string;
}

export default function CustomQRCode({
  value,
  size = 200,
  markerShape = 'squares',
  dataShape = 'squares',
  color = '#4f46e5',
  bgColor = '#ffffff',
  className = '',
  logoType = 'none',
  avatarUrl = '',
  userName = '',
  customLogoUrl = '',
}: CustomQRCodeProps) {
  
  const { qrMatrix, qSize } = useMemo(() => {
    try {
      // Use higher error correction level 'H' or 'Q' when a logo is placed in the center,
      // to ensure the QR remains extremely scannable even with central cell obstruction.
      const ecc = (logoType && logoType !== 'none') ? 'H' : 'M';
      const qr = QRCode.create(value || 'https://meecards.in', {
        errorCorrectionLevel: ecc,
      });
      return { qrMatrix: qr.modules, qSize: qr.modules.size };
    } catch (e) {
      console.error('Failed to generate QR matrix', e);
      return { qrMatrix: null, qSize: 21 };
    }
  }, [value, logoType]);

  const { isCenterLogo, finalCenterSize, centerStart, centerEnd } = useMemo(() => {
    const isCenter = !!(logoType && logoType !== 'none');
    if (!isCenter) {
      return { isCenterLogo: false, finalCenterSize: 0, centerStart: -1, centerEnd: -1 };
    }
    // We want the logo to occupy about 22% - 25% of the total size in terms of cells
    const rawCenterSize = Math.ceil(qSize * 0.25);
    // Align parity so it aligns perfectly with the center of the QR matrix
    const isQSizeOdd = qSize % 2 !== 0;
    const sizeAdjusted = isQSizeOdd 
      ? (rawCenterSize % 2 === 0 ? rawCenterSize + 1 : rawCenterSize)
      : (rawCenterSize % 2 !== 0 ? rawCenterSize + 1 : rawCenterSize);
    
    const start = Math.floor((qSize - sizeAdjusted) / 2);
    const end = start + sizeAdjusted;
    return { isCenterLogo: true, finalCenterSize: sizeAdjusted, centerStart: start, centerEnd: end };
  }, [logoType, qSize]);

  if (!qrMatrix) {
    return (
      <div 
        className={`flex items-center justify-center border border-slate-200 bg-slate-50 text-slate-400 font-medium text-xs rounded-xl ${className}`}
        style={{ width: size, height: size }}
      >
        QR Error
      </div>
    );
  }

  // Draw the three finder patterns
  const renderFinder = (x: number, y: number) => {
    const isBgTransparent = bgColor === 'transparent';
    const bgFill = isBgTransparent ? '#ffffff' : bgColor;

    if (markerShape === 'rounded') {
      return (
        <g key={`finder-${x}-${y}`} className="transition-all duration-300">
          {/* Outer 7x7 rounded rect */}
          <rect
            x={x}
            y={y}
            width={7}
            height={7}
            rx={2}
            ry={2}
            fill={color}
          />
          {/* Inner 5x5 rounded cut out */}
          <rect
            x={x + 1}
            y={y + 1}
            width={5}
            height={5}
            rx={1.2}
            ry={1.2}
            fill={bgFill}
          />
          {/* Core 3x3 solid rounded rect */}
          <rect
            x={x + 2}
            y={y + 2}
            width={3}
            height={3}
            rx={0.8}
            ry={0.8}
            fill={color}
          />
        </g>
      );
    }

    if (markerShape === 'dots') {
      return (
        <g key={`finder-${x}-${y}`} className="transition-all duration-300">
          {/* Outer 7x7 circle (using center coordinates) */}
          <circle
            cx={x + 3.5}
            cy={y + 3.5}
            r={3.5}
            fill={color}
          />
          {/* Inner 5x5 circle cutout */}
          <circle
            cx={x + 3.5}
            cy={y + 3.5}
            r={2.5}
            fill={bgFill}
          />
          {/* Core 3x3 circle */}
          <circle
            cx={x + 3.5}
            cy={y + 3.5}
            r={1.5}
            fill={color}
          />
        </g>
      );
    }

    // Default 'squares'
    return (
      <g key={`finder-${x}-${y}`} className="transition-all duration-300">
        <rect
          x={x}
          y={y}
          width={7}
          height={7}
          fill={color}
        />
        <rect
          x={x + 1}
          y={y + 1}
          width={5}
          height={5}
          fill={bgFill}
        />
        <rect
          x={x + 2}
          y={y + 2}
          width={3}
          height={3}
          fill={color}
        />
      </g>
    );
  };

  const cells: React.ReactNode[] = [];

  for (let row = 0; row < qSize; row++) {
    for (let col = 0; col < qSize; col++) {
      // Skip cells that are in the Finder range
      const isFinder =
        (row < 7 && col < 7) || // Top-Left
        (row < 7 && col >= qSize - 7) || // Top-Right
        (row >= qSize - 7 && col < 7); // Bottom-Left

      if (isFinder) continue;

      // Skip cells that are in the central logo region to prevent collision
      if (isCenterLogo && row >= centerStart && row < centerEnd && col >= centerStart && col < centerEnd) {
        continue;
      }

      const isDark = qrMatrix.get(row, col);
      if (!isDark) continue;

      const key = `cell-${row}-${col}`;

      if (dataShape === 'dots') {
        cells.push(
          <circle
            key={key}
            cx={col + 0.5}
            cy={row + 0.5}
            r={0.38}
            fill={color}
            className="transition-all duration-300"
          />
        );
      } else if (dataShape === 'rounded') {
        cells.push(
          <rect
            key={key}
            x={col + 0.05}
            y={row + 0.05}
            width={0.9}
            height={0.9}
            rx={0.25}
            ry={0.25}
            fill={color}
            className="transition-all duration-300"
          />
        );
      } else {
        // Default squares
        cells.push(
          <rect
            key={key}
            x={col}
            y={row}
            width={1.03}
            height={1.03}
            fill={color}
            className="transition-all duration-300"
          />
        );
      }
    }
  }

  const isBgTransparent = bgColor === 'transparent';
  const plateBg = isBgTransparent ? '#ffffff' : bgColor;

  // Compute initials for avatar fallback
  const initials = useMemo(() => {
    if (!userName) return 'M';
    return userName
      .split(' ')
      .filter(Boolean)
      .map(part => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'M';
  }, [userName]);

  return (
    <svg
      viewBox={`0 0 ${qSize} ${qSize}`}
      width={size}
      height={size}
      className={className}
      style={{ backgroundColor: bgColor }}
    >
      <defs>
        {/* Brand logo gradient */}
        <linearGradient id="qr-brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FF8500" />
        </linearGradient>

        {/* Dynamic clipPath for Avatar logo */}
        {isCenterLogo && (
          <clipPath id={`avatar-clip-${centerStart}`}>
            <rect
              x={centerStart + 0.4}
              y={centerStart + 0.4}
              width={finalCenterSize - 0.8}
              height={finalCenterSize - 0.8}
              rx={0.8}
              ry={0.8}
            />
          </clipPath>
        )}
      </defs>

      {/* Three static custom finders */}
      {renderFinder(0, 0)}
      {renderFinder(qSize - 7, 0)}
      {renderFinder(0, qSize - 7)}

      {/* Render remain modules */}
      {cells}

      {/* Center logo overlay */}
      {isCenterLogo && (
        <g className="transition-all duration-300">
          {/* Central backing plate */}
          <rect
            x={centerStart + 0.15}
            y={centerStart + 0.15}
            width={finalCenterSize - 0.3}
            height={finalCenterSize - 0.3}
            rx={1}
            ry={1}
            fill={plateBg}
            stroke={color}
            strokeWidth={0.12}
          />

          {/* Custom Logo Image Option */}
          {logoType === 'image' && (
            (customLogoUrl || avatarUrl) ? (
              <image
                href={customLogoUrl || avatarUrl}
                x={centerStart + 0.4}
                y={centerStart + 0.4}
                width={finalCenterSize - 0.8}
                height={finalCenterSize - 0.8}
                clipPath={`url(#avatar-clip-${centerStart})`}
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              // Fallback to initials if no custom logo or avatar is present
              <g>
                <rect
                  x={centerStart + 0.4}
                  y={centerStart + 0.4}
                  width={finalCenterSize - 0.8}
                  height={finalCenterSize - 0.8}
                  rx={0.8}
                  ry={0.8}
                  fill={color}
                  opacity={0.1}
                />
                <text
                  x={centerStart + finalCenterSize / 2}
                  y={centerStart + finalCenterSize / 2 + 0.1}
                  fill={color}
                  fontSize={finalCenterSize * 0.28}
                  fontWeight="bold"
                  fontFamily="'Space Grotesk', 'Inter', sans-serif"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {initials}
                </text>
              </g>
            )
          )}

          {/* Avatar Option */}
          {logoType === 'avatar' && (
            avatarUrl ? (
              <image
                href={avatarUrl}
                x={centerStart + 0.4}
                y={centerStart + 0.4}
                width={finalCenterSize - 0.8}
                height={finalCenterSize - 0.8}
                clipPath={`url(#avatar-clip-${centerStart})`}
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              // Fallback to initials if no avatar is uploaded/present
              <g>
                <rect
                  x={centerStart + 0.4}
                  y={centerStart + 0.4}
                  width={finalCenterSize - 0.8}
                  height={finalCenterSize - 0.8}
                  rx={0.8}
                  ry={0.8}
                  fill={color}
                  opacity={0.1}
                />
                <text
                  x={centerStart + finalCenterSize / 2}
                  y={centerStart + finalCenterSize / 2 + 0.1}
                  fill={color}
                  fontSize={finalCenterSize * 0.28}
                  fontWeight="bold"
                  fontFamily="'Space Grotesk', 'Inter', sans-serif"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {initials}
                </text>
              </g>
            )
          )}

          {/* Brand Option */}
          {logoType === 'brand' && (
            <g>
              <rect
                x={centerStart + 0.4}
                y={centerStart + 0.4}
                width={finalCenterSize - 0.8}
                height={finalCenterSize - 0.8}
                rx={0.8}
                ry={0.8}
                fill="url(#qr-brand-grad)"
              />
              <text
                x={centerStart + finalCenterSize / 2}
                y={centerStart + finalCenterSize / 2 + 0.08}
                fill="#ffffff"
                fontSize={finalCenterSize * 0.36}
                fontWeight="900"
                fontFamily="'Space Grotesk', 'Inter', sans-serif"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                M
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
