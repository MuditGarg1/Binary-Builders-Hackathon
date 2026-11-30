// Generates clean synthetic SVG/PNG data URLs for prototype testing without real documents.

function renderSvgToDataUrl(svgString) {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

export function generateSyntheticSampleDoc(docKey, appData) {
  const name = (appData?.personal?.fullName || 'AARAV RAJENDRA SHARMA').toUpperCase();
  const guardian = (appData?.personal?.guardianName || 'RAJENDRA MOHAN SHARMA').toUpperCase();
  const dob = appData?.personal?.dob || '1997-08-14';
  const pan = (appData?.identity?.panNumber || 'ABCDE1234F').toUpperCase();
  const aadhaar = appData?.identity?.aadhaarNumber || '4912 8834 0019';
  const addrLine = `${appData?.address?.line1 || 'Flat 402, Lotus Residency'}, ${
    appData?.address?.city || 'Pune'
  }`;
  const addrLine2 = `${appData?.address?.state || 'Maharashtra'} - ${
    appData?.address?.pinCode || '411001'
  }`;

  const templates = {
    panCard: {
      fileName: 'synthetic-pan-card.svg',
      width: 640,
      height: 400,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#bfdbfe"/></linearGradient></defs>
        <rect width="640" height="400" rx="22" fill="url(#g)" stroke="#3b82f6" stroke-width="3"/>
        <rect x="0" y="0" width="640" height="62" rx="18" fill="#1e3a8a"/>
        <text x="28" y="38" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">SYNTHETIC INCOME TAX SAMPLE CARD</text>
        <text x="480" y="38" font-family="sans-serif" font-size="14" fill="#fde047">PROTOTYPE ONLY</text>
        <text x="28" y="106" font-family="sans-serif" font-size="14" fill="#1e3a8a">Permanent Account Number</text>
        <text x="28" y="140" font-family="monospace" font-size="30" font-weight="bold" fill="#0f172a">${pan}</text>
        <text x="28" y="190" font-family="sans-serif" font-size="13" fill="#475569">Applicant Name</text>
        <text x="28" y="216" font-family="sans-serif" font-size="20" font-weight="bold" fill="#0f172a">${name}</text>
        <text x="28" y="260" font-family="sans-serif" font-size="13" fill="#475569">Father / Guardian Name</text>
        <text x="28" y="286" font-family="sans-serif" font-size="18" font-weight="600" fill="#1e293b">${guardian}</text>
        <text x="28" y="335" font-family="sans-serif" font-size="13" fill="#475569">Date of Birth</text>
        <text x="28" y="360" font-family="monospace" font-size="18" font-weight="bold" fill="#0f172a">${dob}</text>
        <rect x="460" y="110" width="144" height="175" rx="10" fill="#e2e8f0" stroke="#64748b"/>
        <circle cx="532" cy="170" r="32" fill="#94a3b8"/>
        <path d="M484 265 C484 225, 580 225, 580 265" fill="#94a3b8"/>
        <text x="470" y="355" font-family="cursive, sans-serif" font-size="18" fill="#1e293b">A. R. Sharma</text>
      </svg>`,
    },
    aadhaarFront: {
      fileName: 'synthetic-aadhaar-front.svg',
      width: 640,
      height: 400,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
        <rect width="640" height="400" rx="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="0" y="0" width="640" height="20" rx="8" fill="#f97316"/>
        <rect x="0" y="20" width="640" height="36" fill="#ffffff"/>
        <rect x="0" y="56" width="640" height="14" fill="#16a34a"/>
        <text x="28" y="45" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a">SYNTHETIC AADHAAR FRONT • PROTOTYPE SAMPLE</text>
        <rect x="28" y="100" width="140" height="170" rx="10" fill="#f1f5f9" stroke="#94a3b8"/>
        <circle cx="98" cy="158" r="30" fill="#94a3b8"/>
        <path d="M52 250 C52 212, 144 212, 144 250" fill="#94a3b8"/>
        <text x="196" y="132" font-family="sans-serif" font-size="14" fill="#475569">Name</text>
        <text x="196" y="160" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0f172a">${name}</text>
        <text x="196" y="206" font-family="sans-serif" font-size="14" fill="#475569">DOB: ${dob}</text>
        <text x="196" y="236" font-family="sans-serif" font-size="14" fill="#475569">Synthetic ID Sample (Not Official)</text>
        <line x1="28" y1="305" x2="612" y2="305" stroke="#dc2626" stroke-width="2"/>
        <text x="320" y="356" text-anchor="middle" font-family="monospace" font-size="34" font-weight="bold" fill="#0f172a">${aadhaar}</text>
      </svg>`,
    },
    aadhaarBack: {
      fileName: 'synthetic-aadhaar-back.svg',
      width: 640,
      height: 400,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
        <rect width="640" height="400" rx="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="0" y="0" width="640" height="52" rx="18" fill="#1e293b"/>
        <text x="28" y="34" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff">SYNTHETIC AADHAAR BACK • ADDRESS SIDE</text>
        <text x="28" y="108" font-family="sans-serif" font-size="16" font-weight="bold" fill="#334155">Address:</text>
        <text x="28" y="142" font-family="sans-serif" font-size="18" fill="#0f172a">C/O ${guardian}</text>
        <text x="28" y="176" font-family="sans-serif" font-size="18" fill="#0f172a">${addrLine}</text>
        <text x="28" y="210" font-family="sans-serif" font-size="18" fill="#0f172a">${addrLine2}</text>
        <rect x="440" y="95" width="160" height="160" rx="8" fill="#f8fafc" stroke="#64748b" stroke-dasharray="6 4"/>
        <text x="520" y="180" text-anchor="middle" font-family="monospace" font-size="14" fill="#475569">MOCK QR</text>
        <line x1="28" y1="305" x2="612" y2="305" stroke="#dc2626" stroke-width="2"/>
        <text x="320" y="356" text-anchor="middle" font-family="monospace" font-size="34" font-weight="bold" fill="#0f172a">${aadhaar}</text>
      </svg>`,
    },
    applicantPhoto: {
      fileName: 'synthetic-passport-photo.svg',
      width: 360,
      height: 440,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="440" viewBox="0 0 360 440">
        <rect width="360" height="440" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="4"/>
        <circle cx="180" cy="155" r="68" fill="#94a3b8"/>
        <path d="M72 360 C72 260, 288 260, 288 360 Z" fill="#64748b"/>
        <rect x="30" y="384" width="300" height="36" rx="8" fill="#1e293b"/>
        <text x="180" y="408" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff">SYNTHETIC PHOTO SAMPLE</text>
      </svg>`,
    },
    signature: {
      fileName: 'synthetic-signature.svg',
      width: 520,
      height: 180,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="180" viewBox="0 0 520 180">
        <rect width="520" height="180" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <path d="M70 118 C100 45, 130 140, 165 82 C195 36, 200 130, 245 92 C280 62, 305 110, 350 88 C385 72, 410 100, 445 86" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <text x="260" y="158" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">SYNTHETIC SIGNATURE SAMPLE</text>
      </svg>`,
    },
    addressProof: {
      fileName: 'synthetic-utility-bill.svg',
      width: 560,
      height: 400,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="400" viewBox="0 0 560 400">
        <rect width="560" height="400" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="0" y="0" width="560" height="60" rx="12" fill="#0f766e"/>
        <text x="24" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff">SYNTHETIC UTILITY BILL SAMPLE</text>
        <text x="24" y="110" font-family="sans-serif" font-size="15" fill="#475569">Consumer Name: ${name}</text>
        <text x="24" y="148" font-family="sans-serif" font-size="15" fill="#0f172a">Service Address: ${addrLine}</text>
        <text x="24" y="182" font-family="sans-serif" font-size="15" fill="#0f172a">${addrLine2}</text>
        <text x="24" y="240" font-family="monospace" font-size="14" fill="#64748b">Bill Ref: MOCK-2026-88412 • Prototype Only</text>
      </svg>`,
    },
  };

  const tpl = templates[docKey];
  if (!tpl) return null;

  return {
    name: tpl.fileName,
    type: 'image/svg+xml',
    size: tpl.svg.length,
    width: tpl.width,
    height: tpl.height,
    previewUrl: renderSvgToDataUrl(tpl.svg),
    isSyntheticSample: true,
    uploadedAt: new Date().toISOString(),
  };
}
