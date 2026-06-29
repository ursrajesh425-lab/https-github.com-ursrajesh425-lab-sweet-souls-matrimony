import React, { useState } from 'react';
import { User, Shield, Sparkles, AlertCircle, CheckCircle2, ChevronRight, Camera, HelpCircle, Save } from 'lucide-react';
import { UserBiodata } from '../types';

interface ProfileTabProps {
  userProfile: UserBiodata;
  onUpdateProfile: (updated: UserBiodata) => void;
  isPremium: boolean;
}

export default function ProfileTab({ userProfile, onUpdateProfile, isPremium }: ProfileTabProps) {
  const [formData, setFormData] = useState<UserBiodata>(userProfile);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.startsWith('pref_')) {
      const prefKey = name.replace('pref_', '');
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'age' ? parseInt(value) || 24 : value
      }));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  // Simulate AI rewriting/optimization of user bio
  const optimizeBioWithAI = () => {
    if (!formData.name || !formData.profession) {
      alert('Please enter your Name and Profession first so the Sweet Soul AI can tailor your bio!');
      return;
    }
    
    setIsOptimizing(true);
    setTimeout(() => {
      const optimized = `Hi, I'm ${formData.name}. Working as a dedicated ${formData.profession} in ${formData.location || 'India'}. I consider myself a balance of traditional family ethics and forward-thinking modern values. I enjoy spending free time in quiet reading, cafe explorations, and traveling to scenic landscapes. Seeking a sweet, supportive life partner to walk hand-in-hand on this beautiful path of life.`;
      
      setFormData(prev => ({ ...prev, bio: optimized }));
      setIsOptimizing(false);
    }, 1500);
  };

  const startVerificationProcess = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
    }, 2200);
  };

  return (
    <div id="profile-tab-root" className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">
      {/* Profile Header */}
      <div className="bg-white px-4 py-4 border-b border-rose-100 flex flex-col shrink-0">
        <h2 id="profile-screen-title" className="text-lg font-bold text-slate-800 tracking-tight">My Biodata</h2>
        <p className="text-[10px] text-slate-500 font-medium">Update your profile to receive precise match candidates</p>
      </div>

      {/* Main Form Scroll Container */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 flex flex-col gap-5">
        
        {/* User Card Showcase */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl p-4 text-white shadow-sm flex items-center gap-3.5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
          
          <div className="relative w-14 h-14 bg-white/20 rounded-full border border-white/30 flex items-center justify-center shrink-0">
            <User className="w-8 h-8 text-white" />
            <span className="absolute bottom-0 right-0 bg-white p-0.5 rounded-full border border-rose-500">
              <Camera className="w-3 h-3 text-rose-500" />
            </span>
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-sm tracking-tight flex items-center gap-1">
              {formData.name || 'Set Your Name'}
              {isVerified && <CheckCircle2 className="w-4 h-4 text-emerald-300 fill-emerald-800/10" />}
            </h3>
            <p className="text-[10px] text-rose-100 font-medium">
              {formData.age} Yrs • {formData.location || 'Add Location'}
              {formData.height && ` • ${formData.height}`}
              {formData.weight && ` • ${formData.weight}`}
            </p>
            <div className="flex gap-1.5 mt-1.5">
              <span className="text-[8px] bg-white/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                {isPremium ? '★ PREMIUM ACTIVE' : 'FREE TIER MEMBER'}
              </span>
              {isVerified && (
                <span className="text-[8px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">
                  VERIFIED PROFILE
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Verification Widget */}
        {!isVerified && (
          <div className="bg-white border border-rose-100 rounded-2xl p-3.5 flex items-center justify-between shadow-2xs">
            <div className="flex items-start gap-2.5">
              <Shield className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800">Earn Verification Badge</h4>
                <p className="text-[9px] text-slate-400 mt-0.5">
                  Secure matching confidence by uploading reference Aadhaar/Govt ID check.
                </p>
              </div>
            </div>

            <button
              id="btn-verify-now"
              onClick={startVerificationProcess}
              disabled={isVerifying}
              className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100 px-3 py-1.5 rounded-xl cursor-pointer transition-colors"
            >
              {isVerifying ? 'Verifying ID...' : 'Get Verified'}
            </button>
          </div>
        )}

        {/* Success Save alert */}
        {isSaved && (
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] rounded-xl flex items-center gap-2 font-semibold animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Matrimony biodata has been saved successfully! Matches are updated.</span>
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSave} className="bg-white border border-slate-200/80 p-4 rounded-2xl flex flex-col gap-4 shadow-2xs">
          <h3 className="text-xs font-extrabold text-slate-800 border-b border-slate-100 pb-2">Personal Specifics</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">FULL NAME *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
                required
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">AGE (YEARS) *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">RELIGION *</label>
              <select
                name="religion"
                value={formData.religion}
                onChange={handleInputChange}
                className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2 text-slate-700 focus:outline-none focus:border-rose-300"
              >
                <option value="Hindu">Hindu</option>
                <option value="Sikh">Sikh</option>
                <option value="Muslim">Muslim</option>
                <option value="Christian">Christian</option>
                <option value="Jain">Jain</option>
              </select>
            </div>
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">MOTHER TONGUE</label>
              <input
                type="text"
                name="motherTongue"
                placeholder="Hindi, Malayalam, Gujarati..."
                value={formData.motherTongue}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold text-slate-600 block mb-1">LIVING LOCATION</label>
            <input
              type="text"
              name="location"
              placeholder="Mumbai, Maharashtra"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">HEIGHT</label>
              <input
                type="text"
                name="height"
                placeholder="e.g., 5ft 10in"
                value={formData.height || ''}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">WEIGHT</label>
              <input
                type="text"
                name="weight"
                placeholder="e.g., 72 kg"
                value={formData.weight || ''}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold text-slate-600 block mb-1">HABITS & HOBBIES</label>
            <input
              type="text"
              name="habits"
              placeholder="e.g., Guitar, reading novels, weekend cycling, photography"
              value={formData.habits || ''}
              onChange={handleInputChange}
              className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
            />
          </div>

          <h3 className="text-xs font-extrabold text-slate-800 border-b border-slate-100 pb-2 mt-2">Astrology & Horoscope</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">RAASI (MOON SIGN)</label>
              <select
                name="raasi"
                value={formData.raasi || ''}
                onChange={handleInputChange}
                className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2 text-slate-700 focus:outline-none focus:border-rose-300"
              >
                <option value="">Select Raasi</option>
                <option value="Mesh (Aries)">Mesh (Aries)</option>
                <option value="Vrishabha (Taurus)">Vrishabha (Taurus)</option>
                <option value="Mithuna (Gemini)">Mithuna (Gemini)</option>
                <option value="Karka (Cancer)">Karka (Cancer)</option>
                <option value="Simha (Leo)">Simha (Leo)</option>
                <option value="Kanya (Virgo)">Kanya (Virgo)</option>
                <option value="Tula (Libra)">Tula (Libra)</option>
                <option value="Vrishchika (Scorpio)">Vrishchika (Scorpio)</option>
                <option value="Dhanu (Sagittarius)">Dhanu (Sagittarius)</option>
                <option value="Makara (Capricorn)">Makara (Capricorn)</option>
                <option value="Kumbha (Aquarius)">Kumbha (Aquarius)</option>
                <option value="Meena (Pisces)">Meena (Pisces)</option>
              </select>
            </div>
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">NAKSHATRA (BIRTH STAR)</label>
              <select
                name="nakshatra"
                value={formData.nakshatra || ''}
                onChange={handleInputChange}
                className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2 text-slate-700 focus:outline-none focus:border-rose-300"
              >
                <option value="">Select Nakshatra</option>
                <option value="Aswini">Aswini</option>
                <option value="Bharani">Bharani</option>
                <option value="Krittika">Krittika</option>
                <option value="Rohini">Rohini</option>
                <option value="Mrigasira">Mrigasira</option>
                <option value="Arudra">Arudra</option>
                <option value="Punarvasu">Punarvasu</option>
                <option value="Pushya">Pushya</option>
                <option value="Aslesha">Aslesha</option>
                <option value="Magha">Magha</option>
                <option value="Poorvaphalguni">Poorvaphalguni</option>
                <option value="Uttaraphalguni">Uttaraphalguni</option>
                <option value="Hasta">Hasta</option>
                <option value="Chitra">Chitra</option>
                <option value="Swati">Swati</option>
                <option value="Visakha">Visakha</option>
                <option value="Anuradha">Anuradha</option>
                <option value="Jyeshta">Jyeshta</option>
                <option value="Moola">Moola</option>
                <option value="Poorvashada">Poorvashada</option>
                <option value="Uttarashada">Uttarashada</option>
                <option value="Sravana">Sravana</option>
                <option value="Dhanishta">Dhanishta</option>
                <option value="Satabhisha">Satabhisha</option>
                <option value="Poorvabhadra">Poorvabhadra</option>
                <option value="Uttarabhadra">Uttarabhadra</option>
                <option value="Revati">Revati</option>
              </select>
            </div>
          </div>

          <h3 className="text-xs font-extrabold text-slate-800 border-b border-slate-100 pb-2 mt-2">Education & Profession</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">EDUCATION PATH</label>
              <input
                type="text"
                name="education"
                placeholder="B.Tech, MBA, MD..."
                value={formData.education}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">ACTIVE PROFESSION</label>
              <input
                type="text"
                name="profession"
                placeholder="Software Engineer"
                value={formData.profession}
                onChange={handleInputChange}
                className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300"
              />
            </div>
          </div>

          {/* AI Bio Optimizer Field */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[9px] font-bold text-slate-600 uppercase">Personal Bio & Background</label>
              <button
                type="button"
                id="btn-ai-optimize-bio"
                onClick={optimizeBioWithAI}
                disabled={isOptimizing}
                className="text-[9px] font-bold text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-rose-500 fill-rose-500/20" />
                {isOptimizing ? 'AI Drafting Bio...' : 'AI Bio Optimizer'}
              </button>
            </div>
            <textarea
              name="bio"
              rows={4}
              placeholder="Write a sweet summary detailing your personality values..."
              value={formData.bio}
              onChange={handleInputChange}
              className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 focus:outline-none focus:border-rose-300 resize-none leading-relaxed"
            ></textarea>
          </div>

          <button
            id="btn-save-biodata"
            type="submit"
            className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl cursor-pointer text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
          >
            <Save className="w-4 h-4" /> Save Biodata Profile
          </button>
        </form>

      </div>
    </div>
  );
}
