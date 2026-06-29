import React, { useState } from 'react';
import { Phone, Mail, Clock, ShieldCheck, Check, Send, AlertCircle, Copy, CheckSquare } from 'lucide-react';
import { SupportTicket } from '../types';

export default function SupportTab() {
  const [ticketForm, setTicketForm] = useState<SupportTicket>({
    name: '',
    email: '',
    phone: '',
    subject: 'Membership Upgrade Support',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const contactPhone = '9948133869';
  const contactEmail = 'sweetsoulsmatrimony@gmail.com';

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketForm.name.trim() || !ticketForm.email.trim() || !ticketForm.message.trim()) {
      alert('Please fill out Name, Email, and Message fields so our helpdesk can reach you back!');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTicketForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Membership Upgrade Support',
        message: ''
      });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1800);
  };

  return (
    <div id="support-tab-root" className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">
      {/* Support Header */}
      <div className="bg-white px-4 py-4 border-b border-rose-100 flex flex-col shrink-0">
        <h2 id="support-screen-title" className="text-lg font-bold text-slate-800 tracking-tight">Sweet Helpdesk</h2>
        <p className="text-[10px] text-slate-500 font-medium">We are here to support your matchmaking journey</p>
      </div>

      {/* Main Support Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 flex flex-col gap-5">
        
        {/* Urgent Contact Cards */}
        <div className="bg-white border border-rose-100 rounded-2xl p-4 flex flex-col gap-3 shadow-xs">
          <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-rose-500" />
            <span>Direct Helplines (24/7 Support)</span>
          </h3>
          <p className="text-[10px] text-slate-500">
            For urgent profile boosting, verification queries, or offline payments assistance, reach us directly:
          </p>

          <div className="flex flex-col gap-2.5 mt-1 border-t border-slate-50 pt-3">
            {/* Phone */}
            <div className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-rose-50/20 rounded-xl border border-slate-100 transition-colors">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-500" />
                <div>
                  <span className="text-[9px] text-slate-400 block font-bold uppercase">Call Helpdesk</span>
                  <span className="text-xs font-extrabold text-slate-800">{contactPhone}</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleCopy(contactPhone, 'phone')}
                  className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-500 cursor-pointer"
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={`tel:${contactPhone}`}
                  className="p-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white cursor-pointer"
                  title="Dial Now"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-rose-50/20 rounded-xl border border-slate-100 transition-colors">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-500" />
                <div>
                  <span className="text-[9px] text-slate-400 block font-bold uppercase">Write to Support</span>
                  <span className="text-xs font-extrabold text-slate-800 truncate max-w-[170px] block">{contactEmail}</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleCopy(contactEmail, 'email')}
                  className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-500 cursor-pointer"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={`mailto:${contactEmail}`}
                  className="p-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white cursor-pointer"
                  title="Email Now"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Support Ticket Submission Form */}
        <div className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col gap-3 shadow-2xs">
          <h3 className="text-xs font-extrabold text-slate-800">Submit a Support Ticket</h3>
          <p className="text-[10px] text-slate-400">
            Fill out the form below. Our dedicated relationship manager will reply within 2 hours.
          </p>

          {isSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] rounded-xl flex items-start gap-2 leading-relaxed font-semibold animate-in zoom-in-95">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Ticket submitted successfully! Sweet Souls Support Desk has logged this under reference SSM-TICKET-{Math.floor(1000 + Math.random() * 9000)}. We will call you on {ticketForm.phone || 'your phone'} or mail back!</span>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="flex flex-col gap-3.5 mt-1">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] font-bold text-slate-600 block mb-1">YOUR NAME *</label>
                <input
                  type="text"
                  placeholder="Rahul Verma"
                  value={ticketForm.name}
                  onChange={(e) => setTicketForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full text-xs border border-slate-200 rounded-lg px-2.5 py-2 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-300"
                  required
                />
              </div>
              <div>
                <label className="text-[9px] font-bold text-slate-600 block mb-1">PHONE NUMBER</label>
                <input
                  type="tel"
                  placeholder="9948133869"
                  value={ticketForm.phone}
                  onChange={(e) => setTicketForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full text-xs border border-slate-200 rounded-lg px-2.5 py-2 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-300"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">EMAIL ADDRESS *</label>
              <input
                type="email"
                placeholder="sweetsoulsmatrimony@gmail.com"
                value={ticketForm.email}
                onChange={(e) => setTicketForm(prev => ({ ...prev, email: e.target.value }))}
                className="w-full text-xs border border-slate-200 rounded-lg px-2.5 py-2 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-300"
                required
              />
            </div>

            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">SELECT SUBJECT</label>
              <select
                value={ticketForm.subject}
                onChange={(e) => setTicketForm(prev => ({ ...prev, subject: e.target.value }))}
                className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-700 focus:outline-none focus:border-rose-300"
              >
                <option value="Membership Upgrade Support">Membership Upgrade Support</option>
                <option value="Profile Verification Request">Profile Verification Request</option>
                <option value="Photo Upload Help">Photo Upload Help</option>
                <option value="Report Spam Profile">Report Spam Profile</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] font-bold text-slate-600 block mb-1">COMPREHENSIVE MESSAGE *</label>
              <textarea
                rows={3}
                placeholder="Tell us details of your payment query or verification issue..."
                value={ticketForm.message}
                onChange={(e) => setTicketForm(prev => ({ ...prev, message: e.target.value }))}
                className="w-full text-xs border border-slate-200 rounded-lg px-2.5 py-2 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-300 resize-none"
                required
              ></textarea>
            </div>

            <button
              id="btn-submit-ticket"
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold py-2.5 rounded-xl cursor-pointer text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-3.5 h-3.5 animate-spin" />
                  Logging Ticket...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Send Support Request
                </>
              )}
            </button>
          </form>
        </div>

        {/* Safety Badges */}
        <div className="flex justify-around items-center border-t border-slate-100 pt-4 px-2 text-center text-[9px] text-slate-400 font-bold">
          <div className="flex flex-col items-center gap-1">
            <CheckSquare className="w-4 h-4 text-emerald-500" />
            <span>100% Verified</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Clock className="w-4 h-4 text-rose-500" />
            <span>Instant Verifications</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-indigo-500" />
            <span>Strict Privacy</span>
          </div>
        </div>

      </div>
    </div>
  );
}
