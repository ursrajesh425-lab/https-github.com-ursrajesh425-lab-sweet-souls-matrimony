import React, { useState, useEffect, useRef } from 'react';
import { Heart, Send, MessageCircle, ShieldCheck, Check, Sparkles, UserCheck, PhoneCall, ChevronLeft, ArrowRight, Lock } from 'lucide-react';
import { MatrimonyProfile, Message } from '../types';

interface MatchesTabProps {
  profiles: MatrimonyProfile[];
  likedProfiles: string[];
  interestSentProfiles: string[];
  messages: Message[];
  onSendMessage: (profileId: string, text: string, sender: 'user' | 'partner') => void;
  isPremium: boolean;
  onNavigateToPremium: () => void;
}

export default function MatchesTab({
  profiles,
  likedProfiles,
  interestSentProfiles,
  messages,
  onSendMessage,
  isPremium,
  onNavigateToPremium,
}: MatchesTabProps) {
  const [activeChatProfileId, setActiveChatProfileId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // List of profiles that the user either liked OR sent interest to
  const matchCandidates = profiles.filter(
    p => likedProfiles.includes(p.id) || interestSentProfiles.includes(p.id)
  );

  // Filter messages for current active chat
  const currentChatMessages = messages.filter(m => m.profileId === activeChatProfileId);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChatMessages, activeChatProfileId]);

  const activeProfile = profiles.find(p => p.id === activeChatProfileId);

  // Auto-respond algorithm for satisfying mock chat experience
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChatProfileId) return;

    const userMsg = inputText.trim();
    setInputText('');

    // Save user's message
    onSendMessage(activeChatProfileId, userMsg, 'user');

    // Simulate partner response after a delay
    setTimeout(() => {
      let responseText = "Thank you so much for reaching out! I read your biodata profile and think we have wonderful matching values. I'd love to speak with you further! My family's support desk is reachable on SSM-9948133869 or email sweetsoulsmatrimony@gmail.com.";
      
      if (userMsg.toLowerCase().includes('hi') || userMsg.toLowerCase().includes('hello')) {
        responseText = `Hello! Thank you for the interest request. I really like your profile and values. How are you doing?`;
      } else if (userMsg.toLowerCase().includes('call') || userMsg.toLowerCase().includes('phone') || userMsg.toLowerCase().includes('number')) {
        responseText = `Yes! We can definitely connect. Sweet Souls Matrimony support has verified my phone: 9948133869. Let's arrange a family call!`;
      } else if (userMsg.toLowerCase().includes('meet') || userMsg.toLowerCase().includes('where')) {
        responseText = `I reside in ${activeProfile?.location || 'my hometown'}. We can set up a secure video call or cafe meeting once both families agree.`;
      }

      onSendMessage(activeChatProfileId, responseText, 'partner');
    }, 1200);
  };

  if (activeChatProfileId && activeProfile) {
    return (
      <div id="chat-pane-root" className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden animate-in fade-in slide-in-from-right duration-200">
        {/* Chat Header */}
        <div className="bg-white border-b border-rose-100 px-3 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <button
              id="btn-back-to-matches"
              onClick={() => setActiveChatProfileId(null)}
              className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="relative w-9 h-9">
              <img
                src={activeProfile.image}
                alt={activeProfile.name}
                className="w-full h-full object-cover rounded-full border border-rose-200"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 leading-tight">{activeProfile.name}</h4>
              <p className="text-[9px] text-slate-500 font-medium">Online • SSM-{activeProfile.id.toUpperCase()}</p>
            </div>
          </div>

          <div className="flex gap-1.5">
            <a
              id="btn-call-match"
              href={`tel:9948133869`}
              className="p-2 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
              title="Call Match Support"
            >
              <PhoneCall className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Messaging Area */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {/* Welcome disclaimer card */}
          <div className="bg-slate-100 border border-slate-200 p-3 rounded-xl text-center text-[10px] text-slate-500 max-w-xs mx-auto mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
            <span>This secure chat is authenticated. Any sharing of private phone numbers is protected. Support helpdesk is available at sweetsoulsmatrimony@gmail.com</span>
          </div>

          {currentChatMessages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <MessageCircle className="w-10 h-10 text-rose-200 mb-2 animate-bounce" />
              <p className="text-[11px] font-semibold text-slate-600">No messages yet</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Send a pleasant hello to break the ice!</p>
            </div>
          ) : (
            currentChatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${isUser ? 'self-end items-end' : 'self-start items-start'}`}
                >
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      isUser
                        ? 'bg-rose-500 text-white rounded-br-none shadow-xs'
                        : 'bg-white border border-slate-200/80 text-slate-700 rounded-bl-none shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1 px-1 font-medium">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Dock */}
        <form onSubmit={handleSend} className="bg-white border-t border-slate-100 p-3 flex items-center gap-2 shrink-0">
          <input
            id="chat-text-input"
            type="text"
            placeholder="Type your message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-100 border border-slate-200/80 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-rose-400 focus:bg-white transition-all"
          />
          <button
            id="chat-send-submit"
            type="submit"
            className="p-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div id="matches-tab-root" className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">
      {/* Tab Header */}
      <div className="bg-white px-4 py-4 border-b border-rose-100 flex flex-col shrink-0">
        <h2 id="matches-screen-title" className="text-lg font-bold text-slate-800 tracking-tight">Likes & Match requests</h2>
        <p className="text-[10px] text-slate-500 font-medium">Profiles you admired or triggered interest actions</p>
      </div>

      {/* Candidates List Container */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {matchCandidates.length === 0 ? (
          <div id="empty-matches-state" className="flex-1 flex flex-col items-center justify-center text-center py-16">
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-300 mb-3 border border-rose-100/60 animate-pulse">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700">No Matches or Likes yet</h3>
            <p className="text-xs text-slate-400 max-w-[220px] mt-1 leading-relaxed">
              Browse through our customized grooms and brides feeds and send a heart like to spark the connection!
            </p>
          </div>
        ) : (
          matchCandidates.map((profile) => {
            const isLiked = likedProfiles.includes(profile.id);
            const isInterestSent = interestSentProfiles.includes(profile.id);

            return (
              <div
                key={profile.id}
                id={`match-row-${profile.id}`}
                className="bg-white border border-slate-200/60 rounded-xl p-3 flex items-center justify-between shadow-2xs hover:border-rose-200 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img
                      src={profile.image}
                      alt={profile.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">{profile.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">{profile.profession}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      {isLiked && (
                        <span className="text-[9px] bg-rose-50 text-rose-500 font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                          <Heart className="w-2.5 h-2.5 fill-rose-500" /> Liked
                        </span>
                      )}
                      {isInterestSent && (
                        <span className="text-[9px] bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                          <UserCheck className="w-2.5 h-2.5" /> Invited
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {isPremium ? (
                    <button
                      id={`btn-start-chat-match-${profile.id}`}
                      onClick={() => setActiveChatProfileId(profile.id)}
                      className="text-[10px] font-bold text-white bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 px-3 py-2 rounded-lg shadow-2xs cursor-pointer transition-all flex items-center gap-1"
                    >
                      <span>Chat Now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <button
                      id={`btn-premium-locked-chat-${profile.id}`}
                      onClick={onNavigateToPremium}
                      className="text-[10px] font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1.5 border border-slate-200"
                    >
                      <Lock className="w-3 h-3 text-slate-400" />
                      <span>Lock Chat</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
