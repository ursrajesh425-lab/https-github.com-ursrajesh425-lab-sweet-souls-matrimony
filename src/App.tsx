import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, CreditCard, HelpCircle, User, MessageCircle, PhoneCall, Mail } from 'lucide-react';
import { MatrimonyProfile, UserBiodata, Message } from './types';
import { INITIAL_PROFILES } from './data/profiles';

// Import our custom sub-components
import AndroidFrame from './components/AndroidFrame';
import DiscoverTab from './components/DiscoverTab';
import MatchesTab from './components/MatchesTab';
import PaymentTab from './components/PaymentTab';
import SupportTab from './components/SupportTab';
import ProfileTab from './components/ProfileTab';
import ProfileDetailSheet from './components/ProfileDetailSheet';

const defaultUserProfile: UserBiodata = {
  name: 'Rajesh Kumar',
  age: 28,
  gender: 'male',
  religion: 'Hindu',
  motherTongue: 'Hindi',
  location: 'Mumbai, Maharashtra',
  education: 'B.Tech (Computer Science)',
  profession: 'Senior Software Engineer',
  income: '18-20 LPA',
  height: "5'10\"",
  weight: "72 kg",
  habits: "Playing acoustic guitar, trekking, reading historical non-fiction, cycling on weekends",
  raasi: "Mesh (Aries)",
  nakshatra: "Aswini",
  bio: 'A sweet and down-to-earth software consultant who values family ethics, loves hiking, and plays acoustic guitar. Looking for a compassionate partner with matching values to build a sweet future together.',
  preferences: {
    ageMin: 24,
    ageMax: 30,
    religion: 'Hindu',
    location: 'Mumbai'
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('discover');
  const [profiles, setProfiles] = useState<MatrimonyProfile[]>(INITIAL_PROFILES);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);
  const [interestSentProfiles, setInterestSentProfiles] = useState<string[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<MatrimonyProfile | null>(null);
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userProfile, setUserProfile] = useState<UserBiodata>(defaultUserProfile);

  // Load state from localStorage for persistent user experience
  useEffect(() => {
    const cachedLikes = localStorage.getItem('ss_likes');
    const cachedInterests = localStorage.getItem('ss_interests');
    const cachedPremium = localStorage.getItem('ss_premium');
    const cachedProfile = localStorage.getItem('ss_profile');
    const cachedMessages = localStorage.getItem('ss_messages');

    if (cachedLikes) setLikedProfiles(JSON.parse(cachedLikes));
    if (cachedInterests) setInterestSentProfiles(JSON.parse(cachedInterests));
    if (cachedPremium) setIsPremium(JSON.parse(cachedPremium));
    if (cachedProfile) setUserProfile(JSON.parse(cachedProfile));
    
    if (cachedMessages) {
      // Parse dates properly
      const parsed = JSON.parse(cachedMessages).map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp)
      }));
      setMessages(parsed);
    } else {
      // Setup default matches and sweet conversations to populate the app
      const initialMessages: Message[] = [
        {
          id: 'init1',
          profileId: 'b1', // Aisha
          sender: 'partner',
          text: "Hello! I saw your interest request. I really like your background. Let's talk!",
          timestamp: new Date(Date.now() - 3600000 * 2)
        },
        {
          id: 'init2',
          profileId: 'b1',
          sender: 'user',
          text: "Hi Aisha! Thanks for accepting. I am glad you liked my profile too. Where in Mumbai do you live?",
          timestamp: new Date(Date.now() - 3600000)
        }
      ];
      setMessages(initialMessages);
      setLikedProfiles(['b1', 'b3']); // Pre-populate some liked profiles
      setInterestSentProfiles(['b1']); // Pre-populate an active request
    }
  }, []);

  // Save states to localstorage
  const saveLikes = (likes: string[]) => {
    setLikedProfiles(likes);
    localStorage.setItem('ss_likes', JSON.stringify(likes));
  };

  const saveInterests = (interests: string[]) => {
    setInterestSentProfiles(interests);
    localStorage.setItem('ss_interests', JSON.stringify(interests));
  };

  const handleLikeToggle = (id: string) => {
    const updated = likedProfiles.includes(id)
      ? likedProfiles.filter(pId => pId !== id)
      : [...likedProfiles, id];
    saveLikes(updated);
  };

  const handleSendInterest = (id: string) => {
    if (interestSentProfiles.includes(id)) return; // Already sent
    const updated = [...interestSentProfiles, id];
    saveInterests(updated);
  };

  const handleSendMessage = (profileId: string, text: string, sender: 'user' | 'partner') => {
    const newMsg: Message = {
      id: `msg-${Date.now()}-${Math.random()}`,
      profileId,
      sender,
      text,
      timestamp: new Date()
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    localStorage.setItem('ss_messages', JSON.stringify(updated));
  };

  const handleUpdateProfile = (updated: UserBiodata) => {
    setUserProfile(updated);
    localStorage.setItem('ss_profile', JSON.stringify(updated));
  };

  const handleActivatePremium = () => {
    setIsPremium(true);
    localStorage.setItem('ss_premium', JSON.stringify(true));
  };

  const handleBackPress = () => {
    if (selectedProfile) {
      setSelectedProfile(null);
    } else if (activeTab !== 'discover') {
      setActiveTab('discover');
    }
  };

  const handleStartChat = (profileId: string) => {
    setSelectedProfile(null);
    setActiveTab('matches');
  };

  return (
    <AndroidFrame 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onBackPress={handleBackPress}
    >
      <div id="matrimony-app-body" className="flex-1 flex flex-col h-full bg-slate-50 relative overflow-hidden">
        
        {/* Render Tab Contents */}
        <div id="active-tab-panel" className="flex-1 overflow-hidden flex flex-col">
          {activeTab === 'discover' && (
            <DiscoverTab
              profiles={profiles}
              likedProfiles={likedProfiles}
              interestSentProfiles={interestSentProfiles}
              userProfile={userProfile}
              onLikeToggle={handleLikeToggle}
              onSendInterest={handleSendInterest}
              onSelectProfile={setSelectedProfile}
              isPremium={isPremium}
              onNavigateToPremium={() => setActiveTab('payment')}
            />
          )}

          {activeTab === 'matches' && (
            <MatchesTab
              profiles={profiles}
              likedProfiles={likedProfiles}
              interestSentProfiles={interestSentProfiles}
              messages={messages}
              onSendMessage={handleSendMessage}
              isPremium={isPremium}
              onNavigateToPremium={() => setActiveTab('payment')}
            />
          )}

          {activeTab === 'payment' && (
            <PaymentTab
              isPremium={isPremium}
              onActivatePremium={handleActivatePremium}
            />
          )}

          {activeTab === 'support' && (
            <SupportTab />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              userProfile={userProfile}
              onUpdateProfile={handleUpdateProfile}
              isPremium={isPremium}
            />
          )}
        </div>

        {/* Detailed Profile Overlay (Sliding Sheet) */}
        {selectedProfile && (
          <ProfileDetailSheet
            profile={selectedProfile}
            userProfile={userProfile}
            likedProfiles={likedProfiles}
            interestSentProfiles={interestSentProfiles}
            onLikeToggle={handleLikeToggle}
            onSendInterest={handleSendInterest}
            onClose={() => setSelectedProfile(null)}
            isPremium={isPremium}
            onNavigateToPremium={() => setActiveTab('payment')}
            onStartChat={handleStartChat}
          />
        )}

        {/* Bottom Material Design Navigation Bar */}
        <div id="simulated-bottom-nav" className="h-14 bg-white border-t border-rose-100 flex items-center justify-around shrink-0 z-40 shadow-[0_-2px_10px_rgba(244,63,94,0.04)]">
          <button
            id="nav-discover"
            onClick={() => { setSelectedProfile(null); setActiveTab('discover'); }}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors ${
              activeTab === 'discover' ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[9px] font-bold mt-1">Discover</span>
          </button>

          <button
            id="nav-matches"
            onClick={() => { setSelectedProfile(null); setActiveTab('matches'); }}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors relative ${
              activeTab === 'matches' ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span className="text-[9px] font-bold mt-1">Matches</span>
            {likedProfiles.length > 0 && (
              <span className="absolute top-2.5 right-6 w-2 h-2 bg-rose-500 rounded-full"></span>
            )}
          </button>

          <button
            id="nav-payment"
            onClick={() => { setSelectedProfile(null); setActiveTab('payment'); }}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors ${
              activeTab === 'payment' ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-[9px] font-bold mt-1">Premium</span>
          </button>

          <button
            id="nav-support"
            onClick={() => { setSelectedProfile(null); setActiveTab('support'); }}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors ${
              activeTab === 'support' ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-[9px] font-bold mt-1">Support</span>
          </button>

          <button
            id="nav-profile"
            onClick={() => { setSelectedProfile(null); setActiveTab('profile'); }}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors ${
              activeTab === 'profile' ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[9px] font-bold mt-1">Biodata</span>
          </button>
        </div>

      </div>
    </AndroidFrame>
  );
}
