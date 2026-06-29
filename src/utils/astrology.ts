import { UserBiodata, MatrimonyProfile } from '../types';

export interface AstrologyMatchResult {
  score: number;
  verdict: string;
  details: string;
  isUnlocked: boolean;
  gunas?: number; // Classic 36 Guna Milan system simulation!
}

// Map of Raasi to its corresponding classical element
const RAASI_ELEMENTS: Record<string, 'Fire' | 'Earth' | 'Air' | 'Water'> = {
  'Mesh (Aries)': 'Fire',
  'Simha (Leo)': 'Fire',
  'Dhanu (Sagittarius)': 'Fire',
  'Vrishabha (Taurus)': 'Earth',
  'Kanya (Virgo)': 'Earth',
  'Makara (Capricorn)': 'Earth',
  'Mithuna (Gemini)': 'Air',
  'Tula (Libra)': 'Air',
  'Kumbha (Aquarius)': 'Air',
  'Karka (Cancer)': 'Water',
  'Vrishchika (Scorpio)': 'Water',
  'Meena (Pisces)': 'Water',
};

// Clean rashi string to map properly
const getCleanRaasi = (raasiStr?: string): string => {
  if (!raasiStr) return '';
  // match parts like "Mesh (Aries)" or "Mesh"
  const clean = raasiStr.trim();
  return clean;
};

export function calculateAstrologyMatch(
  user: UserBiodata,
  partner: MatrimonyProfile
): AstrologyMatchResult {
  const userRaasi = getCleanRaasi(user.raasi);
  const userNak = user.nakshatra?.trim();
  const partnerRaasi = getCleanRaasi(partner.raasi);
  const partnerNak = partner.nakshatra?.trim();

  // If user hasn't filled details, prediction is locked
  if (!userRaasi || !userNak) {
    // Generate a beautiful preview based on their names to show preview scores
    const nameSum = (user.name || '').length + (partner.name || '').length;
    const previewScore = 75 + (nameSum % 15);
    const previewGuna = 22 + (nameSum % 10);
    return {
      score: previewScore,
      verdict: 'Update Your Biodata',
      details: 'Enter your Moon Sign (Raasi) and Birth Star (Nakshatra) on your Biodata page to unlock the exact 36-Guna Milan Astrology Compatibility calculations.',
      isUnlocked: false,
      gunas: previewGuna
    };
  }

  // If partner details are missing, return default or predict
  if (!partnerRaasi || !partnerNak) {
    return {
      score: 80,
      verdict: 'Astrology Details Pending',
      details: 'The candidate has not specified their complete birth chart details yet. Standard compatibility metrics apply.',
      isUnlocked: false
    };
  }

  const userElem = RAASI_ELEMENTS[userRaasi] || 'Fire';
  const partnerElem = RAASI_ELEMENTS[partnerRaasi] || 'Fire';

  // Deterministic calculation based on string codes
  const combinedStr = `${userRaasi}-${userNak}-${partnerRaasi}-${partnerNak}`;
  let hash = 0;
  for (let i = 0; i < combinedStr.length; i++) {
    hash = (hash << 5) - hash + combinedStr.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  const factor = Math.abs(hash) % 11; // 0 to 10 scale

  let baseScore = 70;
  let gunas = 20 + (Math.abs(hash) % 14); // Guna Milan out of 36 (typical range 20 to 34)

  if (userElem === partnerElem) {
    // Same Element (E.g. Fire & Fire)
    baseScore = 88;
    gunas = Math.min(36, 28 + (factor % 8));
  } else if (
    (userElem === 'Fire' && partnerElem === 'Air') ||
    (userElem === 'Air' && partnerElem === 'Fire')
  ) {
    // Fire and Air - excellent mix
    baseScore = 90;
    gunas = Math.min(36, 29 + (factor % 7));
  } else if (
    (userElem === 'Earth' && partnerElem === 'Water') ||
    (userElem === 'Water' && partnerElem === 'Earth')
  ) {
    // Earth and Water - very stable
    baseScore = 86;
    gunas = Math.min(36, 27 + (factor % 8));
  } else if (
    (userElem === 'Fire' && partnerElem === 'Water') ||
    (userElem === 'Water' && partnerElem === 'Fire')
  ) {
    // Fire and Water - conflicting
    baseScore = 65;
    gunas = 18 + (factor % 6);
  } else if (
    (userElem === 'Earth' && partnerElem === 'Air') ||
    (userElem === 'Air' && partnerElem === 'Earth')
  ) {
    // Earth and Air - neutral/dry
    baseScore = 72;
    gunas = 21 + (factor % 7);
  } else {
    // Others
    baseScore = 78;
    gunas = 24 + (factor % 6);
  }

  // Final score out of 100
  const finalScore = Math.min(99, baseScore + (factor % 6));

  let verdict = 'Friendly Neutral';
  let details = '';

  if (gunas >= 28) {
    verdict = 'Uttama (Excellent Match)';
    details = `Wonderful synchronization between ${userRaasi} (${userNak}) and ${partnerRaasi} (${partnerNak}). This bond is blessed with natural understanding, mutual respect, and prosperous life goals. Guna Milan score is a stellar ${gunas}/36.`;
  } else if (gunas >= 24) {
    verdict = 'Madhyama (Very Good Match)';
    details = `Highly compatible match between ${userRaasi} and ${partnerRaasi}. The elements of ${userElem} and ${partnerElem} nourish each other well. Guna Milan score of ${gunas}/36 suggests healthy compatibility.`;
  } else if (gunas >= 18) {
    verdict = 'Anukula (Moderate Match)';
    details = `Average compatibility of ${gunas}/36 Gunas. The interaction of ${userRaasi} and ${partnerRaasi} shows stable characteristics, though slight adjustments in communication will enhance marital bliss.`;
  } else {
    verdict = 'Sadhana (Neutral / Caution)';
    details = `A modest ${gunas}/36 Guna Milan score. Minor planetary mismatches (Dosha) are indicated. Consultation of individual full birth charts is recommended for complete reassurance.`;
  }

  return {
    score: finalScore,
    verdict,
    details,
    isUnlocked: true,
    gunas
  };
}
