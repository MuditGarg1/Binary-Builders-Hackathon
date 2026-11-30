// Generates clean, crisp synthetic SVG data URLs for prototype demonstration

export function generateSyntheticSampleDoc(docKey, applicant = {}) {
  const name = (applicant.fullName || 'AMIT KUMAR SHARMA').toUpperCase();
  const dob = applicant.dateOfBirth || '1975-01-01';
  const pan = (applicant.panNumber || 'ABCDE1001A').toUpperCase();
  const rawAadhaar = String(applicant.aadhaarNumber || '000000000001').replace(/\D/g, '');
  const formattedAadhaar = rawAadhaar.replace(/(\d{4})(?=\d)/g, '$1 ');

  const street = applicant.address?.street || '101, Demo Colony';
  const city = applicant.address?.city || 'Kurukshetra';
  const state = applicant.address?.state || 'Haryana';
  const postalCode = applicant.address?.postalCode || '136118';
  const addressLine = `${street}, ${city}, ${state} - ${postalCode}`;

  if (docKey === 'panCard') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
      <defs>
        <linearGradient id="panGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#eff6ff"/>
          <stop offset="100%" stop-color="#dbeafe"/>
        </linearGradient>
      </defs>
      <rect width="600" height="380" rx="20" fill="url(#panGrad)" stroke="#2563eb" stroke-width="2.5"/>
      <rect x="0" y="0" width="600" height="60" rx="18" fill="#1e3a8a"/>
      <text x="24" y="38" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#ffffff">INCOME TAX DEPARTMENT • GOVT OF INDIA</text>
      <text x="470" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#fde047">SYNTHETIC CARD</text>
      
      <!-- PAN number box -->
      <text x="28" y="100" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e40af">Permanent Account Number (PAN)</text>
      <rect x="28" y="112" width="280" height="42" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <text x="42" y="142" font-family="monospace" font-size="24" font-weight="700" fill="#0f172a" letter-spacing="2">${pan}</text>

      <!-- Name & DOB -->
      <text x="28" y="185" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">Cardholder Full Name</text>
      <text x="28" y="212" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#0f172a">${name}</text>

      <text x="28" y="255" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">Date of Birth</text>
      <text x="28" y="280" font-family="monospace" font-size="18" font-weight="700" fill="#1e293b">${dob}</text>

      <!-- Emblem / Chip representation -->
      <rect x="440" y="90" width="120" height="150" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <circle cx="500" cy="145" r="28" fill="#cbd5e1"/>
      <path d="M460 220 C460 185, 540 185, 540 220" fill="#cbd5e1"/>
      <text x="455" y="270" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#64748b">OFFICIAL PHOTO</text>
      
      <!-- Hologram badge -->
      <rect x="28" y="315" width="140" height="32" rx="6" fill="#fef08a" stroke="#ca8a04"/>
      <text x="40" y="336" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#854d0e">VERIFIED RECORD</text>
    </svg>`;

    return {
      fileName: 'synthetic-pan-card.svg',
      fileType: 'image/svg+xml',
      dataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
      extractedNumber: pan,
      extractedName: name,
      extractedDob: dob,
    };
  }

  if (docKey === 'aadhaarCard') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
      <rect width="600" height="380" rx="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
      <!-- Tricolor header -->
      <rect x="0" y="0" width="600" height="16" rx="8" fill="#f97316"/>
      <rect x="0" y="16" width="600" height="32" fill="#ffffff"/>
      <rect x="0" y="48" width="600" height="12" fill="#16a34a"/>
      <text x="24" y="38" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0f172a">GOVERNMENT OF INDIA • UNIQUE IDENTIFICATION AUTHORITY</text>

      <!-- Photo box -->
      <rect x="28" y="80" width="115" height="145" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
      <circle cx="85" cy="130" r="26" fill="#cbd5e1"/>
      <path d="M48 205 C48 175, 122 175, 122 205" fill="#cbd5e1"/>

      <!-- Details -->
      <text x="165" y="105" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">Name</text>
      <text x="165" y="130" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="#0f172a">${name}</text>

      <text x="165" y="165" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">Date of Birth (DOB)</text>
      <text x="165" y="188" font-family="monospace" font-size="16" font-weight="700" fill="#1e293b">${dob}</text>

      <text x="165" y="222" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">Registered Address</text>
      <text x="165" y="242" font-family="system-ui, sans-serif" font-size="13" font-weight="500" fill="#334155">${addressLine}</text>

      <!-- Aadhaar number band -->
      <rect x="28" y="295" width="544" height="52" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="200" y="330" font-family="monospace" font-size="24" font-weight="700" fill="#0f172a" letter-spacing="4">${formattedAadhaar || '0000 0000 0001'}</text>
    </svg>`;

    return {
      fileName: 'synthetic-aadhaar-card.svg',
      fileType: 'image/svg+xml',
      dataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
      extractedNumber: rawAadhaar,
      extractedName: name,
      extractedDob: dob,
      extractedAddress: addressLine,
    };
  }

  return null;
}
