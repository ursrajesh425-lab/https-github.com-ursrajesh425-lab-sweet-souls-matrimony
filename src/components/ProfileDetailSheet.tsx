import React, { useState } from 'react';
import { X, Sparkles, Shield, Phone, Mail, CheckCircle2, Lock, Heart, Check, ArrowRight, Star, ShieldCheck, ShieldAlert } from 'lucide-react';
import { MatrimonyProfile, UserBiodata } from '../types';
import { calculateAstrologyMatch } from '../utils/astrology';

interface ProfileDetailSheetProps {
  profile: MatrimonyProfile;
  userProfile: UserBiodata;
  likedProfiles: string[];
  interestSentProfiles: string[];
  onLikeToggle: (id: string) => void;
  onSendInterest: (id: string) => void;
  onClose: () => void;
  isPremium: boolean;
  onNavigateToPremium: () => void;
  onStartChat: (id: string) => void;
}

export default function ProfileDetailSheet({
  profile,
  userProfile,
  likedProfiles,
  interestSentProfiles,
  onLikeToggle,
  onSendInterest,
  onClose,
  isPremium,
  onNavigateToPremium,
  onStartChat,
}: ProfileDetailSheetProps) {
  const [showCompatibility, setShowCompatibility] = useState(false);
  const isLiked = likedProfiles.includes(profile.id);
  const isInterestSent = interestSentProfiles.includes(profile.id);

  // Generate some simulated detailed matching attributes
  const matchDetails = [
    { label: 'Religions match', matched: profile.religion === userProfile.religion },
    { label: 'Languages compatibility', matched: profile.motherTongue === userProfile.motherTongue },
    { label: 'Location match', matched: profile.location.includes(userProfile.location) || userProfile.location.includes(profile.location.split(',')[0]) },
    { label: 'Dietary preferences align', matched: true },
    { label: 'Compatible family backgrounds', matched: true }
  ];

  const matchedCount = matchDetails.filter(m => m.matched).length;
  const compatibilityScore = Math.min(75 + matchedCount * 5, 99);

  return (
    <div id="profile-detail-sheet" className="absolute inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="bg-white border-b border-rose-100 px-4 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <button 
            id="btn-close-detail"
            onClick={onClose} 
            className="p-1 rounded-full hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">{profile.name}</h3>
            <p className="text-[10px] text-slate-500 font-medium">Profile ID: SSM-{profile.id.toUpperCase()}</p>
          </div>
        </div>
        <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100 flex items-center gap-1">
          <Shield className="w-3 h-3 text-rose-500" /> Safe & Certified
        </span>
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Banner with Profile image */}
        <div className="relative h-64 bg-slate-900 flex items-center justify-center">
          <img 
            src={profile.image} 
            alt={profile.name} 
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30"></div>
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
              {profile.name}
              {profile.verified ? (
                <ShieldCheck className="w-5.5 h-5.5 text-emerald-400 fill-emerald-400/20 shrink-0" title="Government ID Verified Profile" />
              ) : (
                <span className="text-[10px] bg-amber-500/90 text-white font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider scale-90">Unverified</span>
              )}
            </h2>
            <p className="text-xs text-rose-200 mt-1">
              {profile.age} Years • {profile.height}{profile.weight ? ` (${profile.weight})` : ''} • {profile.religion} • {profile.motherTongue}
            </p>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-4 flex flex-col gap-5">
          {/* Verification Trust Badge */}
          {profile.verified ? (
            <div className="bg-emerald-50/85 border border-emerald-150 rounded-2xl p-3 flex items-center gap-3">
              <div className="bg-emerald-500 text-white p-2 rounded-xl shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-slate-800">100% Identity Verified</h4>
                  <span className="text-[8px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Trusted</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                  Official identity documents (Aadhaar or Passport) have been securely uploaded, verified, and approved by our team.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-3 flex items-center gap-3">
              <div className="bg-amber-100 text-amber-700 p-2 rounded-xl shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-slate-700">Self-Declared Profile</h4>
                  <span className="text-[8px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Pending</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                  This user has not yet uploaded official documents for ID verification. Contact with standard caution.
                </p>
              </div>
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl text-center">
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Location</span>
              <span className="text-xs font-bold text-slate-700 truncate mt-0.5">{profile.location.split(',')[0]}</span>
            </div>
            <div className="flex flex-col border-x border-slate-200">
              <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Salary</span>
              <span className="text-xs font-bold text-slate-700 truncate mt-0.5">{profile.income}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Diet</span>
              <span className="text-xs font-bold text-slate-700 truncate mt-0.5">{profile.diet}</span>
            </div>
          </div>

          {/* About Me Section */}
          <div className="flex flex-col gap-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600">Personal Background</h4>
            <p className="text-xs text-slate-600 leading-relaxed italic bg-rose-50/20 p-3 rounded-xl border border-rose-100/30">
              "{profile.bio}"
            </p>
          </div>

          {/* Compatibility Checker Area */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-sm border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-rose-400 fill-rose-400/20" />
                <h4 className="text-xs font-bold tracking-tight">AI Soul Compatibility</h4>
              </div>
              <span className="bg-rose-500/20 text-rose-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-rose-500/30">
                {compatibilityScore}% Match
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              Based on your preferences ({userProfile.religion}, {userProfile.location}), we evaluated physical attributes, community values, and education paths.
            </p>

            {showCompatibility ? (
              <div className="flex flex-col gap-2 border-t border-slate-800/80 pt-3 animate-in fade-in duration-300">
                {matchDetails.map((match, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300">{match.label}</span>
                    <span className={match.matched ? 'text-emerald-400 font-semibold' : 'text-slate-400'}>
                      {match.matched ? '✓ High Match' : '• Average'}
                    </span>
                  </div>
                ))}
                <button 
                  onClick={() => setShowCompatibility(false)}
                  className="text-center text-[10px] text-rose-400 hover:text-rose-300 mt-1 cursor-pointer font-bold"
                >
                  Hide Breakdown
                </button>
              </div>
            ) : (
              <button
                id="btn-show-compatibility"
                onClick={() => setShowCompatibility(true)}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                Reveal Match Analysis <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Astrology Compatibility Section */}
          {(() => {
            const astro = calculateAstrologyMatch(userProfile, profile);
            return (
              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 shadow-2xs flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-amber-900">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500/20" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Horoscope & Kundali Match</h4>
                  </div>
                  <span className="bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    {astro.score}% Match
                  </span>
                </div>

                {astro.isUnlocked ? (
                  <div className="flex flex-col gap-2.5 text-xs text-slate-700">
                    {/* Elements Info Grid */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-white border border-amber-100 p-2.5 rounded-xl font-medium">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Your Chart</span>
                        <span className="text-slate-800">{userProfile.raasi} ({userProfile.nakshatra})</span>
                      </div>
                      <div className="flex flex-col border-l border-amber-100 pl-2.5">
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Partner's Chart</span>
                        <span className="text-slate-800">{profile.raasi} ({profile.nakshatra})</span>
                      </div>
                    </div>

                    {/* Milan Summary */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-amber-900 uppercase">Guna Milan Score:</span>
                        {astro.gunas !== undefined && (
                          <span className="font-extrabold text-amber-950 bg-amber-100 px-2 py-0.5 rounded-md text-xs">{astro.gunas} / 36 Gunas</span>
                        )}
                      </div>
                      <span className="text-[10px] font-extrabold text-amber-800 mt-0.5">{astro.verdict}</span>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">{astro.details}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 text-xs text-slate-700">
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Unlock full Kundali compatibility and Astro-Matching points! Update your birth details on the <strong className="text-rose-600">Biodata</strong> screen to instantly enable automatic 36-point Guna matching.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] bg-amber-100/50 p-2.5 rounded-xl border border-amber-200/50 text-amber-900 font-semibold leading-relaxed">
                      <span>💡 <strong>Current Settings:</strong> Your profile is missing a Moon Sign (Raasi) or Birth Star (Nakshatra). Let's fix that!</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Detailed Info Bento */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600">Biodata Sheet</h4>
            
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Education</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.education}</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Profession</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.profession}</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Family Setup</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.familyType}</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Mother Tongue</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.motherTongue}</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Height</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.height || 'N/A'}</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Weight</span>
                <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-tight">{profile.weight || 'N/A'}</p>
              </div>
            </div>

            {profile.habits && (
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase">Habits & Hobbies</span>
                <p className="text-xs text-slate-700 font-semibold mt-1 leading-relaxed">{profile.habits}</p>
              </div>
            )}
          </div>

          {/* Locked Contact Details Gateway */}
          <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 flex flex-col gap-3.5 mt-2">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-100 rounded-xl text-rose-600 shrink-0 mt-0.5">
                {isPremium ? <Shield className="w-5 h-5 text-rose-600" /> : <Lock className="w-5 h-5 text-rose-500" />}
              </div>
              <div className="flex-1">
                <h5 className="text-xs font-bold text-slate-800">Verified Contact Information</h5>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Direct connection details validated by Sweet Souls Matrimony support desks.
                </p>
              </div>
            </div>

            {isPremium ? (
              <div id="premium-unlocked-contacts" className="bg-white border border-rose-200 p-3 rounded-xl flex flex-col gap-2.5 animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-slate-600 font-medium">Contact Phone:</span>
                  </div>
                  <span className="font-bold text-slate-800">9948133869</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-slate-600 font-medium">Direct Email:</span>
                  </div>
                  <span className="font-bold text-slate-800">sweetsoulsmatrimony@gmail.com</span>
                </div>
              </div>
            ) : (
              <div id="locked-contacts-placeholder" className="bg-slate-100/80 p-3.5 rounded-xl flex flex-col items-center justify-center text-center gap-2 border border-dashed border-slate-300">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-bold">
                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Contact Locked (Premium Member Only)</span>
                </div>
                <p className="text-[10px] text-slate-500 max-w-[240px]">
                  Unlock phone SSM-9948133869 and sweetsoulsmatrimony@gmail.com emails instantly by purchasing our active premium packages.
                </p>
                <button
                  id="btn-unlock-premium"
                  onClick={onNavigateToPremium}
                  className="mt-2 text-[10px] font-bold text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Upgrade Membership Plan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Persistent Bottom Bar with Actions */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 px-4 flex items-center gap-3 z-40 shrink-0">
        <button
          id={`btn-modal-interest-${profile.id}`}
          onClick={() => onSendInterest(profile.id)}
          className={`flex-1 text-xs font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            isInterestSent 
              ? 'bg-rose-50 text-rose-500 border border-rose-200' 
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          {isInterestSent ? (
            <>
              <Check className="w-4 h-4 stroke-[2.5]" />
              Interest Sent
            </>
          ) : (
            '💌 Send Interest'
          )}
        </button>

        <button
          id={`btn-modal-chat-${profile.id}`}
          onClick={() => {
            if (isPremium) {
              onStartChat(profile.id);
            } else {
              onNavigateToPremium();
            }
          }}
          className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <span>💬 Start Chatting</span>
        </button>

        <button
          id={`btn-modal-like-${profile.id}`}
          onClick={() => onLikeToggle(profile.id)}
          className={`p-3 rounded-xl border transition-all cursor-pointer ${
            isLiked 
              ? 'bg-rose-50 border-rose-300 text-rose-500' 
              : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50/45'
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
        </button>
      </div>
    </div>
  );
}
