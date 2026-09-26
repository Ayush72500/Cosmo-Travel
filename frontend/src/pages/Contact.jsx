import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
          We'd Love to Hear From You
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold text-[#2C1810]">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-[#7C6C63]">
          Have questions about a stay or dining reservation? Send us a message and our team will respond promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFD5] shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#2C1810]">Email Support</h3>
            <p className="text-xs text-[#7C6C63]">concierge@cosmotravel.com</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8DFD5] shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#2C1810]">Phone Line</h3>
            <p className="text-xs text-[#7C6C63]">+91 1800 123 4567 (Mon-Sat, 9am - 8pm)</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8DFD5] shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] text-[#C85A32] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#2C1810]">Head Office</h3>
            <p className="text-xs text-[#7C6C63]">Connaught Place, New Delhi, India 110001</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-[#E8DFD5] shadow-md space-y-6">
          <h2 className="font-serif-heading text-2xl font-bold text-[#2C1810]">
            Send a Message
          </h2>

          {isSubmitted ? (
            <div className="p-8 bg-[#FAF6F0] rounded-2xl border border-[#C85A32]/30 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-10 h-10 text-[#C85A32] mx-auto" />
              <h3 className="font-bold text-[#2C1810] text-lg">Thank You!</h3>
              <p className="text-sm text-[#7C6C63]">
                Your message has been sent successfully. Our team will get back to you shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-2 text-xs font-semibold text-[#C85A32] hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63]">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="How can we help you?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63]">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all text-sm inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
