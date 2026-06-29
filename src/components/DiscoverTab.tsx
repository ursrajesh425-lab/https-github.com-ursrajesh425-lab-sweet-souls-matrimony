import React, { useState } from 'react';
import { Search, SlidersHorizontal, Heart, Check, HelpCircle, Star, Sparkles, MapPin, Briefcase, GraduationCap, Calendar, Users, ShieldCheck } from 'lucide-react';
import { MatrimonyProfile, UserBiodata } from '../types';
import { calculateAstrologyMatch } from '../utils/astrology';

interface DiscoverTabProps {
  profiles: MatrimonyProfile[];
  likedProfiles: string[];
  interestSentProfiles: string[];
  userProfile: UserBiodata;
  onLikeToggle: (id: string) => void;
  onSendInterest: (id: string) => void;
  onSelectProfile: (profile: MatrimonyProfile) => void;
  isPremium: boolean;
  onNavigateToPremium: () => void;
}

export default function DiscoverTab({
  profiles,
  likedProfiles,
  interestSentProfiles,
  userProfile,
  onLikeToggle,
  onSendInterest,
  onSelectProfile,
  isPremium,
  onNavigateToPremium,
}: DiscoverTabProps) {
  const [genderFilter, setGenderFilter] = useState<'female' | 'male'>(
    userProfile.gender === 'male' ? 'female' : 'male'
  );
  const [religionFilter, setReligionFilter] = useState<string>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [ageFilter, setAgeFilter] = useState<number>(35); // Max age slider
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(false);

  // Unique list for dropdown filters
  const religions = ['All', ...Array.from(new Set(profiles.map(p => p.religion)))];
  const locations = ['All', 'Mumbai', 'Bangalore', 'Delhi', 'Hyderabad', 'Ahmedabad', 'Chandigarh'];

  const filteredProfiles = profiles.filter(profile => {
    // Basic gender match (show opposite by default, or user's select)
    if (profile.gender !== genderFilter) return false;

    // Search query matching (name, profession, education, location)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = profile.name.toLowerCase().includes(query);
      const matchProf = profile.profession.toLowerCase().includes(query);
      const matchLoc = profile.location.toLowerCase().includes(query);
      const matchEdu = profile.education.toLowerCase().includes(query);
      if (!matchName && !matchProf && !matchLoc && !matchEdu) return false;
    }

    // Religion match
    if (religionFilter !== 'All' && profile.religion !== religionFilter) return false;

    // Location match
    if (locationFilter !== 'All') {
      const matchLoc = profile.location.toLowerCase().includes(locationFilter.toLowerCase());
      if (!matchLoc) return false;
    }

    // Age match (up to selected age)
    if (profile.age > ageFilter) return false;

    return true;
  });

  // Simple compatibility algorithm returning dynamic matching scores
  const getCompatibilityScore = (profile: MatrimonyProfile) => {
    let score = 75; // Baseline
    if (profile.religion === userProfile.religion) score += 10;
    if (profile.motherTongue === userProfile.motherTongue) score += 5;
    if (profile.diet === (userProfile.gender === 'male' ? 'Vegetarian' : 'Vegetarian')) score += 5; // Preference match
    
    // Age gap check
    const ageDiff = Math.abs(profile.age - userProfile.age);
    if (ageDiff <= 2) score += 10;
    else if (ageDiff <= 5) score += 5;

    return Math.min(score, 99);
  };

  return (
    <div id="discover-tab-root" className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">
      {/* Mini App Header */}
      <div id="discover-mini-header" className="bg-white px-4 py-3 border-b border-rose-100 flex flex-col gap-2 shadow-xs shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="discover-screen-title" className="text-lg font-bold text-slate-800 tracking-tight">Discover Souls</h2>
            <p className="text-[10px] text-slate-500 font-medium">Find your sweet match based on preference</p>
          </div>
          <div className="flex gap-1.5 bg-rose-50 p-0.5 rounded-full border border-rose-100">
            <button
              id="toggle-bride-view"
              onClick={() => setGenderFilter('female')}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                genderFilter === 'female' 
                  ? 'bg-rose-500 text-white shadow-xs' 
                  : 'text-rose-700 hover:bg-rose-100'
              }`}
            >
              Brides
            </button>
            <button
              id="toggle-groom-view"
              onClick={() => setGenderFilter('male')}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                genderFilter === 'male' 
                  ? 'bg-rose-500 text-white shadow-xs' 
                  : 'text-rose-700 hover:bg-rose-100'
              }`}
            >
              Grooms
            </button>
          </div>
        </div>

        {/* Search Bar & Filter Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              id="search-input"
              type="text"
              placeholder="Search by name, career, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-100 border border-slate-200/80 rounded-xl pl-9 pr-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
            />
          </div>
          <button
            id="btn-toggle-filters"
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
              showFilters 
                ? 'bg-rose-50 border-rose-300 text-rose-600' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title="Filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Collapsible Advanced Filters */}
        {showFilters && (
          <div id="advanced-filters-panel" className="bg-slate-50 border border-rose-100/70 p-3 rounded-xl mt-1 flex flex-col gap-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-semibold text-slate-600 block mb-1">Religion / Faith</label>
                <select
                  id="filter-religion"
                  value={religionFilter}
                  onChange={(e) => setReligionFilter(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-lg p-1.5 text-slate-700 focus:outline-none focus:border-rose-300"
                >
                  {religions.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-semibold text-slate-600 block mb-1">City / Region</label>
                <select
                  id="filter-location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-lg p-1.5 text-slate-700 focus:outline-none focus:border-rose-300"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-[10px] font-semibold text-slate-600 mb-1">
                <span>Maximum Age</span>
                <span className="text-rose-600 font-bold">{ageFilter} Years</span>
              </div>
              <input
                id="filter-age-range"
                type="range"
                min="24"
                max="35"
                value={ageFilter}
                onChange={(e) => setAgeFilter(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Profiles Feed */}
      <div id="discover-feed-container" className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-4">
        {filteredProfiles.length === 0 ? (
          <div id="empty-feed-state" className="flex-1 flex flex-col items-center justify-center text-center p-6 mt-12">
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-400 mb-3 border border-rose-100">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-semibold text-slate-800">No matching souls found</h3>
            <p className="text-xs text-slate-500 max-w-[240px] mt-1">
              Try resetting your filters or widening your search query to see more profiles!
            </p>
            <button
              id="btn-reset-filters"
              onClick={() => {
                setReligionFilter('All');
                setLocationFilter('All');
                setAgeFilter(35);
                setSearchQuery('');
              }}
              className="mt-4 text-xs font-bold text-rose-600 bg-rose-50 px-4 py-2 rounded-xl border border-rose-200 hover:bg-rose-100 cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProfiles.map((profile) => {
            const isLiked = likedProfiles.includes(profile.id);
            const isInterestSent = interestSentProfiles.includes(profile.id);
            const score = getCompatibilityScore(profile);

            return (
              <div
                key={profile.id}
                id={`profile-card-${profile.id}`}
                className="bg-white border border-rose-100/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                {/* Image & Match Score Header */}
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onClick={() => onSelectProfile(profile)}
                  />
                  
                  {/* Verified Badge */}
                  {profile.verified && (
                    <span className="absolute top-3 left-3 bg-emerald-600/95 backdrop-blur-xs text-white text-[9px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm border border-emerald-400/30">
                      <ShieldCheck className="w-3.5 h-3.5 text-white" /> ID Verified
                    </span>
                  )}

                  {/* Compatibility Badge */}
                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white p-1.5 rounded-lg flex flex-col items-center">
                    <div className="flex items-center gap-0.5 text-rose-400">
                      <Sparkles className="w-3 h-3 fill-rose-400" />
                      <span className="text-[10px] font-extrabold">{score}%</span>
                    </div>
                    <span className="text-[7px] text-slate-300 uppercase tracking-wider font-semibold">Match Score</span>
                  </div>

                  {/* Info Gradient Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/70 to-transparent p-3 flex items-end">
                    <div>
                      <h3 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5">
                        {profile.name}
                        {profile.verified && (
                          <span className="inline-flex items-center justify-center bg-emerald-500 text-white rounded-full p-0.5" title="Government ID Verified">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                        <span className="text-xs text-rose-200 font-normal">({profile.age} Yrs, {profile.height})</span>
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-3.5 flex flex-col gap-2.5">
                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{profile.religion}, {profile.motherTongue}</span>
                    </div>
                    <div className="flex items-center gap-1.5 col-span-2">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{profile.profession} ({profile.income})</span>
                    </div>
                  </div>

                  {/* Astrology Match Section */}
                  {(() => {
                    const astroResult = calculateAstrologyMatch(userProfile, profile);
                    return (
                      <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-2.5 flex flex-col gap-1 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-amber-800">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Astrology Match</span>
                          </div>
                          <div className="flex items-center gap-1 bg-amber-100 px-2 py-0.5 rounded-full text-[9px] font-extrabold text-amber-900">
                            {astroResult.isUnlocked ? (
                              <>
                                <span>{astroResult.score}% Compatibility</span>
                                {astroResult.gunas !== undefined && (
                                  <span className="text-[7.5px] text-amber-700 font-normal">({astroResult.gunas}/36 Gunas)</span>
                                )}
                              </>
                            ) : (
                              <span className="text-amber-800 font-medium">Locked 🔒</span>
                            )}
                          </div>
                        </div>
                        {astroResult.isUnlocked ? (
                          <div className="text-[10px] text-slate-600 leading-tight">
                            <div className="flex items-center justify-between font-semibold text-slate-700 mb-0.5">
                              <span>Partner: {profile.raasi} ({profile.nakshatra})</span>
                              <span className="text-amber-800 text-[9.5px] font-extrabold">{astroResult.verdict}</span>
                            </div>
                            <p className="text-[9px] text-slate-500">{astroResult.details}</p>
                          </div>
                        ) : (
                          <div className="flex justify-between items-center gap-2">
                            <p className="text-[9.5px] text-amber-800 leading-tight">
                              Please enter your <strong className="text-amber-900 font-extrabold">Moon Sign (Raasi)</strong> and <strong className="text-amber-900 font-extrabold">Birth Star (Nakshatra)</strong> in the Biodata tab to view complete Guna Milan details!
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Short Bio */}
                  <p className="text-[11px] text-slate-500 line-clamp-2 italic leading-relaxed border-t border-slate-100 pt-2.5">
                    "{profile.bio}"
                  </p>

                  {/* Action Buttons footer */}
                  <div className="flex items-center gap-2 mt-1.5 pt-2.5 border-t border-slate-100">
                    <button
                      id={`btn-view-details-${profile.id}`}
                      onClick={() => onSelectProfile(profile)}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold py-2 px-3 rounded-xl transition-all cursor-pointer text-center"
                    >
                      View Full Bio
                    </button>

                    <button
                      id={`btn-interest-${profile.id}`}
                      onClick={() => onSendInterest(profile.id)}
                      className={`flex-1 text-[11px] font-bold py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm ${
                        isInterestSent 
                          ? 'bg-rose-50 text-rose-500 border border-rose-200 font-bold' 
                          : 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold'
                      }`}
                    >
                      {isInterestSent ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          Sent Request
                        </>
                      ) : (
                        '💌 Send Interest'
                      )}
                    </button>

                    <button
                      id={`btn-like-${profile.id}`}
                      onClick={() => onLikeToggle(profile.id)}
                      className={`p-2 rounded-xl border transition-all cursor-pointer ${
                        isLiked 
                          ? 'bg-rose-50 border-rose-300 text-rose-500 scale-105' 
                          : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50/45'
                      }`}
                      title={isLiked ? "Unlike Profile" : "Like Profile"}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
