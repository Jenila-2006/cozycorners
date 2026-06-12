import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, Send, HelpCircle, MessageSquare, Bot, 
  Sparkles, CheckCircle, ChevronDown, ChevronUp, Star, PhoneCall
} from 'lucide-react';
import { faqs } from '../data';

interface ContactFAQProps {
  viewType: 'faq' | 'contact';
  onSubmitContactForm: (formData: {
    fullName: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
  }) => void;
}

export default function ContactFAQ({ viewType, onSubmitContactForm }: ContactFAQProps) {
  // FAQ accordion active state
  const [activeFaqId, setActiveFaqId] = useState<string | null>('fq1');

  // Contact form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Villa Purchase');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Live Chat simulation state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    { sender: 'bot', text: 'Welcome to CozyCorners. I am your premium digital concierge. How can I guide your property discovery today?', time: '11:39 PM' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [botIsTyping, setBotIsTyping] = useState(false);

  const handleFaqToggle = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    onSubmitContactForm({
      fullName,
      email,
      phone,
      interest,
      message
    });

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 4000);
  };

  // Live Chat prompt presets
  const chatPresets = [
    { label: 'Verify Land Titles', reply: 'All parcel records inside CozyCorners carry mandatory Title Insurance certificates and dual surveyor stamps. No unverified land enters our network.' },
    { label: 'Schedule Escort Vehicle', reply: 'Absolutely. We coordinate private chauffeur vehicles to escort buyers directly from the airport terminal to any select property gallery.' },
    { label: 'General Fee Structure', reply: 'We enforce transparent pricing. Sellers pay a standard 2.5% escrow management fee. Buyers pay zero supplementary CozyCorners premiums.' }
  ];

  const handleChatTriggerPreset = (preset: { label: string; reply: string }) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text: preset.label, time: timeNow };
    
    setChatMessages((prev) => [...prev, userMsg]);
    setBotIsTyping(true);

    setTimeout(() => {
      const botMsg = { sender: 'bot' as const, text: preset.reply, time: timeNow };
      setChatMessages((prev) => [...prev, botMsg]);
      setBotIsTyping(false);
    }, 800);
  };

  const handleSendCustomChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text: chatInput, time: timeNow };

    setChatMessages((prev) => [...prev, userMsg]);
    const inputVal = chatInput.toLowerCase();
    setChatInput('');
    setBotIsTyping(true);

    setTimeout(() => {
      let replyText = 'Thank you for your message. One of our verified brokers will get in touch regarding this enquiry. You can also send a direct request to Sarah or David!';
      if (inputVal.includes('price') || inputVal.includes('cost')) {
        replyText = 'Property prices on CozyCorners range from $490,000 for luxury metropolitan apartments up to $4,950,000 for verified commercial hubs and ocean villas.';
      } else if (inputVal.includes('land') || inputVal.includes('field') || inputVal.includes('farm')) {
        replyText = 'We have two premier vacant acreage plots currently available for sale: Aspen Ridge (2.4 Acres, level clearing) and Sunny Meadows Farm (18 Acres, fertile soil).';
      } else if (inputVal.includes('visit') || inputVal.includes('tour') || inputVal.includes('schedule')) {
        replyText = 'You can book direct visits on any detail card by entering your desired hour and phone. We coordinate escort transportation support for all viewings.';
      }

      setChatMessages((prev) => [...prev, { sender: 'bot', text: replyText, time: timeNow }]);
      setBotIsTyping(false);
    }, 1000);
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl">

        {/* 1. FAQ ACCORDION SECTION */}
        {viewType === 'faq' && (
          <div id="faq-section" className="space-y-12 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Property Hub Help</span>
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-slate font-normal mt-2">
                Frequently Asked Inquiries
              </h2>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed">
                Review our comprehensive protocols. If your inquiry is not addressed here, feel free to drop a direct note to our helpdesk.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {faqs.map((item) => {
                const isOpen = activeFaqId === item.id;
                return (
                  <div 
                    key={item.id}
                    className="border border-gray-200 rounded overflow-hidden transition-all duration-300 bg-white shadow-sm"
                  >
                    <button
                      onClick={() => handleFaqToggle(item.id)}
                      className={`w-full flex items-center justify-between p-5 text-left transition-colors cursor-pointer select-none ${
                        isOpen ? 'bg-gold-50/20 text-gold-700' : 'text-[#1A1A1A] hover:bg-gray-50'
                      }`}
                    >
                      <h4 className="font-display font-bold text-sm sm:text-base pr-4 flex items-center">
                        <HelpCircle className="h-4.5 w-4.5 text-gold-500 mr-2.5 shrink-0" />
                        <span>{item.question}</span>
                      </h4>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-gold-500 shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-5 border-t border-gray-150 bg-white animate-in slide-in-from-top-1 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}


        {/* 2. CONTACT US PAGE */}
        {viewType === 'contact' && (
          <div id="contact-section" className="space-y-16 animate-in fade-in duration-300">
            
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Inquire Directly</span>
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-slate font-normal mt-2">
                We Would Love To Connect
              </h2>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed">
                Whether you wish to secure a beachfront villa or clear out legal titles, write us a direct message and we will respond within 2 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* CONTACT DETAILS & MOCK MAP (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Office Specs Card */}
                <div className="bg-[#0F172A] text-white rounded-lg p-6 sm:p-8 space-y-6 border border-gray-800 shadow-sm">
                  <h3 className="font-serif text-xl font-normal text-white border-b border-gray-800 pb-3">CozyCorners HQ</h3>
                  
                  <div className="space-y-5 text-xs font-sans">
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-gold-500 mr-3.5 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Central Office Address</p>
                        <p className="text-gray-300 mt-1 leading-normal">
                          Suite 500, Prestige Real Estate block<br />
                          750 Metropolis Center, Penthouse Row
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-gold-400 mr-3.5 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Private Line (Inquiries)</p>
                        <p className="text-gray-300 mt-1 leading-normal">+1 (800) 555-COZY</p>
                        <p className="text-gray-400 mt-0.5 text-[10px]">+1 (555) 302-8571 (Intl)</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Mail className="h-5 w-5 text-gold-400 mr-3.5 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Direct Email Channels</p>
                        <p className="text-gray-300 mt-1 leading-normal">support@cozycorners.com</p>
                        <p className="text-gray-400 mt-0.5 text-[10px]">compliance@cozycorners.com</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Clock className="h-5 w-5 text-gold-400 mr-3.5 shrink-0" />
                      <div>
                        <p className="font-bold text-white">Advisement Hours</p>
                        <p className="text-gray-300 mt-1 leading-normal">Monday to Saturday: 9:00 AM - 7:00 PM</p>
                        <p className="text-gray-400 mt-0.5 text-[10px]">Sunday: Private booking viewings only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HQ Mock grid map */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center text-xs shadow-sm">
                  <p className="font-sans font-bold text-[#1A1A1A] flex items-center justify-center space-x-1.5 mb-2.5">
                    <MapPin className="h-4 w-4 text-gold-500 animate-bounce" />
                    <span>Metropolis Penthouse Row Locator</span>
                  </p>
                  <p className="text-gray-400 leading-normal text-[11px] mb-3 font-sans">
                    Our central office overlooks the Financial Hub Terminal. Secure customer underground valet parking available 24/7.
                  </p>
                  
                  {/* Schematic vector layout */}
                  <div className="h-28 bg-slate-100 rounded-xl relative border border-gray-200 overflow-hidden flex items-center justify-center font-mono text-[9px] text-gray-400 select-none">
                    <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
                    {/* Road layout */}
                    <div className="h-4 w-full bg-white absolute top-1/2 -translate-y-1/2 border-y border-gray-200/50" />
                    <div className="w-6 h-full bg-white absolute left-1/3 border-x border-gray-200/50" />
                    {/* Anchor Pin */}
                    <div className="absolute left-[33%] top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-white p-1 rounded-full shadow-lg border-2 border-white">
                      ★ HQ
                    </div>
                    <span className="relative z-10 font-bold tracking-widest uppercase bg-white/80 px-2 py-0.5 rounded shadow-sm text-gray-700">Financial Hub Terminal</span>
                  </div>
                </div>

              </div>

              {/* DIRECT CONTACT FORM (7 cols) */}
              <div className="lg:col-span-7 bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-1">Direct Counsel Request</h3>
                <p className="text-gray-400 text-xs mb-6 font-sans">
                  Write down your property parameters and our regional specialist will contact you in 2 hours with curated zonation reports.
                </p>

                {formSubmitted ? (
                  <div className="p-10 bg-gold-50 border border-gold-200 rounded-2xl text-center text-xs animate-in zoom-in-95">
                    <div className="h-10 w-10 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                      ✓
                    </div>
                    <h4 className="font-display font-extrabold text-luxury-slate">Counsel Request Logged Successfully</h4>
                    <p className="text-gray-500 mt-2 font-sans leading-relaxed max-w-sm mx-auto">
                      All transaction details are encrypted securely under CozyCorners GDPR safeguards. Sarah Jenkins has been notified to prepare zonation reports.
                    </p>
                    <div className="mt-4 text-[10px] text-gray-400 font-mono">
                      Request ID: PRE-CC-96173
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Marcus Sterling"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full text-xs p-3 bg-gray-50 border border-gray-150 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Personal Email</label>
                        <input
                          type="email"
                          required
                          placeholder="marcus@vc-fund.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full text-xs p-3 bg-gray-50 border border-gray-150 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Phone Connection</label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 000-0000"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full text-xs p-3 bg-gray-50 border border-gray-150 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Property Interest</label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full text-xs p-3 bg-gray-50 border border-gray-150 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                      >
                        <option value="Villa Purchase">Villa Purchase (Luxury Residences)</option>
                        <option value="Apartment Loft">Apartment Loft (Urban lofts)</option>
                        <option value="Vacant Land Space">Vacant Land Space (Acreage &amp; Farms)</option>
                        <option value="Corporate Office">Corporate Office (Commercial Hubs)</option>
                        <option value="Other Consultation">Other Consultation &amp; Listing Sale</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Your Spatial Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Detail any specific preferences regarding bedroom layouts, custom budget boundaries, acreage limits, or school zones..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full text-xs p-3 bg-gray-50 border border-gray-150 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#1A1A1A] hover:bg-gold-500 text-white font-sans text-xs font-bold uppercase tracking-widest rounded cursor-pointer transition-all"
                    >
                      Process Counsel Request
                    </button>
                  </form>
                )}

              </div>

            </div>

            {/* LIVE DIGITAL CONCIERGE CHAT WINDOW (ADVANCED FEATURES - FULL WIDTH) */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm transition-all" id="live-chat-panel">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Left panel instructions (4 cols) */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <Bot className="h-6 w-6 text-gold-500 animate-bounce" />
                      <span className="font-sans font-bold text-sm uppercase tracking-widest text-[#1A1A1A]">Digital Concierge</span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-[#1A1A1A] mt-2">Instant Chat Assistant</h4>
                    <p className="text-gray-500 text-xs mt-2 leading-relaxed font-sans">
                      Our live AI model assistant can provide immediate responses regarding vacant land deeds, private airfield travel times, and average market valuations. Select any preset query, or write down a custom message.
                    </p>
                  </div>

                  {/* Preset prompts buttons list */}
                  <div className="mt-6 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Suggested Questions</p>
                    <div className="flex flex-col gap-1.5">
                      {chatPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleChatTriggerPreset(preset)}
                          className="text-left text-[11px] p-2.5 rounded border border-gray-200 bg-white hover:border-gold-500 hover:text-gold-700 transition cursor-pointer text-gray-600 leading-normal"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right chat interface timeline (8 cols) */}
                <div className="lg:col-span-8 bg-gray-50 rounded-lg border border-gray-200 p-4.5 flex flex-col h-[350px] justify-between shadow-inner">
                  {/* Message container */}
                  <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 flex flex-col-reverse justify-start">
                    {botIsTyping && (
                      <div className="flex items-center space-x-2 text-xs text-gray-400 italic">
                        <Bot className="h-3 w-3 animate-spin text-gold-500" />
                        <span>Concierge is drafting...</span>
                      </div>
                    )}
                    
                    {/* Render messages in reverse chronological order for scroll safety */}
                    {[...chatMessages].reverse().map((msg, idx) => {
                      const isBot = msg.sender === 'bot';
                      return (
                        <div 
                          key={idx}
                          className={`flex flex-col max-w-[80%] ${isBot ? 'self-start items-start' : 'self-end items-end'}`}
                        >
                          <div className={`rounded p-3.5 text-xs leading-relaxed ${
                            isBot 
                              ? 'bg-white text-[#1A1A1A] border border-gray-200 rounded-tl-none' 
                              : 'bg-gold-500 text-white rounded-tr-none font-medium'
                          }`}>
                            {msg.text}
                          </div>
                          <span className="text-[9px] text-gray-400 mt-1 font-mono">{msg.time}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Input form */}
                  <form onSubmit={handleSendCustomChat} className="flex gap-2 border-t border-gray-200 pt-3">
                    <input
                      type="text"
                      placeholder="Write your custom message e.g. What is the acreage rate?"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 text-xs px-3.5 py-3 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-gold-500 bg-white"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim()}
                      className="bg-[#1A1A1A] hover:bg-gold-500 text-white h-11 w-11 rounded flex items-center justify-center transition disabled:opacity-40 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
