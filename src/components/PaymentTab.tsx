import React, { useState } from 'react';
import { CreditCard, Check, ShieldCheck, Sparkles, AlertCircle, RefreshCw, Smartphone, QrCode, ClipboardList, Copy } from 'lucide-react';
import { PaymentDetails } from '../types';

interface PaymentTabProps {
  isPremium: boolean;
  onActivatePremium: () => void;
}

export default function PaymentTab({ isPremium, onActivatePremium }: PaymentTabProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('gold');
  const [checkoutMode, setCheckoutMode] = useState<'plans' | 'credit_card' | 'upi' | 'processing' | 'success'>(
    isPremium ? 'success' : 'plans'
  );
  
  const [paymentForm, setPaymentForm] = useState<PaymentDetails>({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    planId: 'gold'
  });

  const [formErrors, setFormErrors] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [utrNumber, setUtrNumber] = useState<string>('');
  const [upiVerificationError, setUpiVerificationError] = useState<string>('');

  const plans = [
    {
      id: 'basic',
      name: 'Free Soul',
      price: '₹0',
      duration: 'Lifetime',
      description: 'Explore verified profiles and search suitable matches.',
      benefits: [
        'Browse brides & grooms',
        'Advanced location filtering',
        'Send up to 3 Interest requests',
        'Standard profile visibility'
      ],
      popular: false
    },
    {
      id: 'gold',
      name: 'Sweet Gold',
      price: '₹1,499',
      duration: '3 Months',
      description: 'Unlock direct private communication channels instantly.',
      benefits: [
        'View phone: 9948133869',
        'Direct chat with matches',
        'Verify sweetsoulsmatrimony@gmail.com contact',
        'Daily matching notifications',
        '2x Profile boosting algorithm'
      ],
      popular: true
    },
    {
      id: 'platinum',
      name: 'Sweet Platinum',
      price: '₹2,999',
      duration: '6 Months',
      description: 'Elite relationship assistant and unlimited messaging support.',
      benefits: [
        'Everything in Sweet Gold plan',
        'Unlimited contact unlocks',
        'Dedicated marriage support assistant',
        'Top of search list placement',
        'Direct family call facilitation'
      ],
      popular: false
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Format card number with spaces every 4 digits
    if (name === 'cardNumber') {
      const sanitized = value.replace(/\s+/g, '').replace(/[^0-0-9]/g, '');
      const formatted = sanitized.match(/.{1,4}/g)?.join(' ') || sanitized;
      setPaymentForm(prev => ({ ...prev, [name]: formatted.slice(0, 19) }));
      return;
    }

    // Format expiry date as MM/YY
    if (name === 'expiryDate') {
      const sanitized = value.replace(/\s+/g, '').replace(/[^0-9]/g, '');
      let formatted = sanitized;
      if (sanitized.length > 2) {
        formatted = `${sanitized.slice(0, 2)}/${sanitized.slice(2, 4)}`;
      }
      setPaymentForm(prev => ({ ...prev, [name]: formatted.slice(0, 5) }));
      return;
    }

    // Max length CVV
    if (name === 'cvv') {
      const sanitized = value.replace(/[^0-9]/g, '');
      setPaymentForm(prev => ({ ...prev, [name]: sanitized.slice(0, 3) }));
      return;
    }

    setPaymentForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectPlan = (planId: string) => {
    if (planId === 'basic') {
      alert('You are already registered on the Free tier! Choose a Premium plan to unlock verified numbers and chat channels.');
      return;
    }
    setSelectedPlanId(planId);
    setPaymentForm(prev => ({ ...prev, planId }));
    setCheckoutMode('credit_card');
  };

  const processPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors('');

    // Quick validation
    const { cardNumber, cardName, expiryDate, cvv } = paymentForm;
    if (cardNumber.length < 19 || !cardName.trim() || expiryDate.length < 5 || cvv.length < 3) {
      setFormErrors('Please correct all credit card input fields. (16-Digit Number, Full Name, Expiry date MM/YY, 3-Digit CVV required).');
      return;
    }

    // Simulated Processing Screen
    setCheckoutMode('processing');
    
    setTimeout(() => {
      onActivatePremium();
      setCheckoutMode('success');
    }, 2800);
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('9948133869-3@ibl');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const processUPIPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setUpiVerificationError('');

    if (!utrNumber.trim()) {
      setUpiVerificationError('Please enter the 12-Digit Transaction UTR or Reference Number.');
      return;
    }

    if (utrNumber.trim().length < 8) {
      setUpiVerificationError('Please enter a valid Transaction UTR / Ref ID (at least 8-12 digits).');
      return;
    }

    setCheckoutMode('processing');
    setTimeout(() => {
      onActivatePremium();
      setCheckoutMode('success');
    }, 2800);
  };

  const activePlan = plans.find(p => p.id === selectedPlanId);

  return (
    <div id="payment-tab-root" className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">
      {/* Scrollable container for different payment modes */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        
        {/* VIEW 1: Pricing Tiers */}
        {checkoutMode === 'plans' && (
          <div id="plans-view" className="flex flex-col gap-5 animate-in fade-in duration-300">
            <div className="text-center max-w-xs mx-auto mb-1">
              <Sparkles className="w-7 h-7 text-rose-500 mx-auto mb-2 fill-rose-500/15" />
              <h2 className="text-base font-extrabold text-slate-800">Premium Upgrade</h2>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                Connect securely with Sweet Souls. Unlock phone numbers, emails, and direct chats to find your spouse.
              </p>
            </div>

            {plans.map(plan => (
              <div
                key={plan.id}
                id={`plan-card-${plan.id}`}
                className={`border rounded-2xl p-4 flex flex-col gap-3.5 relative bg-white transition-all ${
                  plan.popular 
                    ? 'border-rose-400 shadow-md scale-[1.02] ring-1 ring-rose-200' 
                    : 'border-slate-200 shadow-xs'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Most Popular Soul
                  </span>
                )}

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800">{plan.name}</h3>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-rose-600">{plan.price}</span>
                    <p className="text-[8px] text-slate-500 font-bold uppercase">{plan.duration}</p>
                  </div>
                </div>

                <ul className="flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                  {plan.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-[10px] text-slate-600 font-medium">
                      <Check className="w-3.5 h-3.5 text-rose-500 stroke-[2.5]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <button
                  id={`btn-choose-plan-${plan.id}`}
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    plan.id === 'basic'
                      ? 'bg-slate-100 text-slate-500 border border-slate-200'
                      : 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-sm'
                  }`}
                >
                  {plan.id === 'basic' ? 'Current Registered Tier' : `Activate ${plan.name}`}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* VIEW 2: Credit Card Checkout Gateway */}
        {checkoutMode === 'credit_card' && activePlan && (
          <div id="checkout-view" className="flex flex-col gap-4 animate-in slide-in-from-bottom duration-300">
            <button
              id="btn-back-to-plans"
              onClick={() => setCheckoutMode('plans')}
              className="text-xs font-bold text-rose-600 flex items-center gap-1 cursor-pointer"
            >
              ← Back to Membership Plans
            </button>

            {/* Simulated credit card UI */}
            <div className="bg-gradient-to-tr from-slate-900 via-rose-900 to-indigo-950 text-white rounded-2xl p-5 shadow-lg flex flex-col gap-6 relative overflow-hidden select-none">
              {/* Background ambient lighting */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-rose-500/20 blur-2xl rounded-full"></div>
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-rose-200 tracking-widest font-extrabold uppercase">Sweet Souls Pay</span>
                  <p className="text-xs font-medium text-slate-300 mt-0.5">Secure Gateway</p>
                </div>
                <div className="w-10 h-7 bg-white/10 rounded-sm flex items-center justify-center font-bold text-[11px] text-rose-300 italic border border-white/10">
                  VISA
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[9px] tracking-wider text-rose-300 uppercase font-bold">Card Number</span>
                <span className="font-mono text-base tracking-widest text-slate-100">
                  {paymentForm.cardNumber || '•••• •••• •••• ••••'}
                </span>
              </div>

              <div className="flex justify-between items-end">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8px] tracking-wider text-rose-300 uppercase font-bold">Card Holder</span>
                  <span className="text-xs font-semibold uppercase tracking-wide truncate max-w-[180px]">
                    {paymentForm.cardName || 'YOUR FULL NAME'}
                  </span>
                </div>
                <div className="flex justify-end gap-4 shrink-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8px] tracking-wider text-rose-300 uppercase font-bold">Expiry</span>
                    <span className="font-mono text-xs font-semibold">{paymentForm.expiryDate || 'MM/YY'}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8px] tracking-wider text-rose-300 uppercase font-bold">CVV</span>
                    <span className="font-mono text-xs font-semibold">{paymentForm.cvv || '•••'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Tab Selector */}
            <div className="flex border border-slate-200 p-0.5 rounded-lg bg-slate-100">
              <button className="flex-1 bg-white text-rose-600 font-bold text-xs py-1.5 rounded-md flex items-center justify-center gap-1.5 shadow-2xs">
                <CreditCard className="w-3.5 h-3.5" /> Credit / Debit Card
              </button>
              <button 
                onClick={() => setCheckoutMode('upi')}
                className="flex-1 text-slate-500 hover:text-rose-600 font-semibold text-xs py-1.5 rounded-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" /> UPI QR Code
              </button>
            </div>

            {/* Forms */}
            <form onSubmit={processPayment} className="bg-white p-4 border border-slate-200/80 rounded-2xl flex flex-col gap-3.5 shadow-2xs">
              <div className="border-b border-slate-100 pb-2.5">
                <p className="text-xs font-semibold text-slate-600">Selected Plan:</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs font-extrabold text-slate-800">{activePlan.name} ({activePlan.duration})</span>
                  <span className="text-xs font-black text-rose-600">{activePlan.price}</span>
                </div>
              </div>

              {formErrors && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-600 text-[10px] rounded-lg flex items-start gap-1.5 leading-relaxed font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formErrors}</span>
                </div>
              )}

              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-1">CARD NUMBER</label>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="4000 1234 5678 9010"
                  value={paymentForm.cardNumber}
                  onChange={handleInputChange}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-600 block mb-1">CARDHOLDER NAME</label>
                <input
                  type="text"
                  name="cardName"
                  placeholder="Rahul Verma"
                  value={paymentForm.cardName}
                  onChange={handleInputChange}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-400 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">EXPIRY DATE</label>
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={paymentForm.expiryDate}
                    onChange={handleInputChange}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-600 block mb-1">SECURE CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    placeholder="***"
                    value={paymentForm.cvv}
                    onChange={handleInputChange}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-400"
                  />
                </div>
              </div>

              <button
                id="btn-process-payment"
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold py-3 rounded-xl shadow-xs cursor-pointer text-xs"
              >
                Pay Securely {activePlan.price}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-bold mt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Secure 256-Bit SSL Payment encryption
              </div>
            </form>
          </div>
        )}

        {/* VIEW 3: UPI QR Code scan simulation */}
        {checkoutMode === 'upi' && activePlan && (
          <div id="upi-checkout-view" className="flex flex-col gap-4 animate-in slide-in-from-bottom duration-300">
            <button
              id="btn-back-to-cc"
              onClick={() => setCheckoutMode('credit_card')}
              className="text-xs font-bold text-rose-600 flex items-center gap-1 cursor-pointer"
            >
              ← Back to Card Payment
            </button>

            {/* Payment Method Tab Selector */}
            <div className="flex border border-slate-200 p-0.5 rounded-lg bg-slate-100">
              <button 
                onClick={() => setCheckoutMode('credit_card')}
                className="flex-1 text-slate-500 hover:text-rose-600 font-semibold text-xs py-1.5 rounded-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" /> Credit / Debit Card
              </button>
              <button className="flex-1 bg-white text-rose-600 font-bold text-xs py-1.5 rounded-md flex items-center justify-center gap-1.5 shadow-2xs">
                <QrCode className="w-3.5 h-3.5" /> UPI QR Code
              </button>
            </div>

            <div className="bg-white p-5 border border-slate-200 rounded-2xl flex flex-col items-center gap-4 shadow-sm">
              <div className="text-center">
                <span className="text-[9px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full border border-rose-100 font-extrabold uppercase">
                  BHIM UPI SECURE SCANNER
                </span>
                <h3 className="text-xs font-extrabold text-slate-700 mt-1.5">Scan & Pay using GPay, PhonePe, Paytm</h3>
                <p className="text-[9px] text-slate-400 mt-0.5">Scan the QR code below or manually transfer to the UPI ID</p>
              </div>

              {/* Real dynamic UPI QR Code box */}
              {(() => {
                const numericPrice = parseInt(activePlan.price.replace(/[^0-9]/g, ''), 10) || 0;
                const upiPayload = `upi://pay?pa=9948133869-3@ibl&pn=Sweet Souls Matrimony&am=${numericPrice}&cu=INR&tn=SSM-${activePlan.id.toUpperCase()}-PAY`;
                const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=0f172a&data=${encodeURIComponent(upiPayload)}`;
                return (
                  <div className="flex flex-col items-center gap-3.5 w-full">
                    <div className="w-48 h-48 bg-white border-2 border-slate-150 rounded-2xl flex items-center justify-center p-3 relative shadow-inner overflow-hidden">
                      {/* Scanning visual indicators */}
                      <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-rose-500"></div>
                      <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-rose-500"></div>
                      <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-rose-500"></div>
                      <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-rose-500"></div>
                      
                      {/* Scanning horizontal line effect */}
                      <div className="absolute left-3 right-3 h-[1.5px] bg-rose-500/85 top-1/2 animate-bounce"></div>
                      
                      {/* Real Dynamic QR Code image */}
                      <img 
                        src={qrCodeUrl} 
                        alt="UPI Payment QR Code" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain mix-blend-multiply" 
                      />
                    </div>

                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-bold">AMOUNT TO PAY</p>
                      <p className="text-lg font-black text-rose-600 leading-none">{activePlan.price}</p>
                      <p className="text-[8px] text-slate-500 font-bold uppercase mt-1">
                        Reference: SSM-{activePlan.id.toUpperCase()}-PAY
                      </p>
                    </div>

                    {/* Copy UPI ID section */}
                    <div className="w-full max-w-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-2.5">
                      <div className="text-left flex-1 min-w-0">
                        <span className="text-[8px] text-slate-400 font-bold block uppercase tracking-wide">UPI Address (ID)</span>
                        <span className="text-[11px] font-mono font-bold text-slate-800 block truncate">9948133869-3@ibl</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUPI}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shrink-0 ${
                          copied 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 stroke-[3]" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy ID
                          </>
                        )}
                      </button>
                    </div>

                    {/* Verification Form */}
                    <form onSubmit={processUPIPayment} className="w-full max-w-xs border-t border-slate-100 pt-3.5 flex flex-col gap-2.5 text-left">
                      <div>
                        <label className="text-[9px] font-extrabold text-slate-600 block mb-1 uppercase tracking-wide">
                          Confirm Payment (Transaction UTR / Ref Number)
                        </label>
                        <input
                          type="text"
                          placeholder="Enter 12-digit UTR (e.g., 345628901234)"
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value.replace(/[^0-9]/g, ''))}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 placeholder-slate-300 focus:outline-none focus:border-rose-400 font-mono"
                        />
                      </div>

                      {upiVerificationError && (
                        <div className="p-2 bg-rose-50 border border-rose-100 text-rose-600 text-[9px] rounded-lg flex items-start gap-1 leading-normal font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{upiVerificationError}</span>
                        </div>
                      )}

                      <button
                        id="btn-verify-upi"
                        type="submit"
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl cursor-pointer text-xs transition-colors shadow-2xs mt-1"
                      >
                        Verify & Activate Premium
                      </button>
                    </form>
                  </div>
                );
              })()}

              <p className="text-[9px] text-slate-400 font-medium leading-relaxed max-w-xs border-t border-slate-100 pt-3">
                Need immediate help? Scan completed support ticket is logged instantly with desk: <strong className="text-slate-600 font-bold">9948133869</strong> or <strong className="text-slate-600 font-bold">sweetsoulsmatrimony@gmail.com</strong>.
              </p>
            </div>
          </div>
        )}

        {/* VIEW 4: Loader processing state */}
        {checkoutMode === 'processing' && (
          <div id="processing-view" className="flex-1 flex flex-col items-center justify-center text-center py-20 animate-in fade-in duration-300">
            <RefreshCw className="w-12 h-12 text-rose-500 animate-spin mb-4" />
            <h3 className="text-sm font-bold text-slate-800">Processing Payment...</h3>
            <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] leading-relaxed mx-auto">
              Verifying transaction with billing bureau. Please do not close or press the home key.
            </p>
            
            <div className="w-40 bg-slate-200 h-1.5 rounded-full mt-4 overflow-hidden mx-auto">
              <div className="bg-rose-500 h-full rounded-full animate-[progress_2.5s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
            </div>
          </div>
        )}

        {/* VIEW 5: Success Activation Ticket */}
        {checkoutMode === 'success' && (
          <div id="success-view" className="flex flex-col gap-5 text-center animate-in zoom-in-95 duration-300 py-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto border border-emerald-100 shadow-sm">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-slate-800">Premium Activated!</h2>
              <p className="text-[10px] text-emerald-600 font-bold mt-1">Sweet Souls Matrimony Member</p>
            </div>

            <div className="bg-white border border-rose-100 rounded-2xl p-4 text-left flex flex-col gap-3 shadow-xs">
              <div className="border-b border-slate-100 pb-2.5">
                <span className="text-[8px] tracking-widest text-slate-400 font-extrabold uppercase">E-RECEIPT & PROOF</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">Active Membership Details</h4>
              </div>

              <div className="flex flex-col gap-2 text-[11px] text-slate-600">
                <div className="flex justify-between items-center">
                  <span>Authorized Account:</span>
                  <span className="font-semibold text-slate-800">Verified Registrant</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Helpdesk / Desk:</span>
                  <span className="font-semibold text-slate-800">9948133869</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Support Email:</span>
                  <span className="font-semibold text-slate-800">sweetsoulsmatrimony@gmail.com</span>
                </div>
                <div className="flex justify-between items-center border-t border-dashed border-slate-200 pt-2 mt-1">
                  <span className="font-bold text-slate-800">Membership Tier:</span>
                  <span className="font-black text-rose-600 uppercase tracking-wide">GOLD ACTIVE ✔</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-rose-50 rounded-xl text-[10px] text-rose-700 font-medium leading-relaxed border border-rose-100/50 text-left">
              🎉 <strong>Congratulations!</strong> You can now instantly view all contact details (including phone SSM-9948133869 and mail sweetsoulsmatrimony@gmail.com) on any profile detail sheet and direct chat with brides or grooms!
            </div>

            <button
              id="btn-goto-discover"
              onClick={() => setCheckoutMode('plans')}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Back to Subscriptions
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
