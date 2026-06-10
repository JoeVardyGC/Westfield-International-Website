import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Bookmark, Star } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#faf9f6] border-b border-stone-200 scroll-mt-16 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b border-stone-200">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 border border-[#002D72]/30 bg-[#002D72]/5 py-1 px-3">
              <Star className="w-3.5 h-3.5 text-[#002D72] fill-[#FDB913]" />
              <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-[#002D72] uppercase">
                Interact & Coordinate
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-stone-900">
              Connect with Our Registry
            </h2>
            
            <p className="font-sans text-[13px] sm:text-sm text-stone-600 leading-relaxed font-light">
              Have queries regarding school buses, academic criteria, tuition schedules, or uniform fitting? Drop us a line or tour our campus.
            </p>
          </div>
          <div className="text-left lg:text-right">
            <span className="font-mono text-xs text-stone-400">OFFICE REGISTRATION ACTIVE</span>
          </div>
        </div>

        {/* Info Grid: Info & Map vs Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Contact Cards & Map - ColSpan 5 */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Cards Grid */}
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start space-x-4 bg-white border border-stone-200 p-6">
                <div className="p-2.5 border border-[#002D72]/20 bg-[#002D72]/5 text-[#002D72] flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#002D72]">School Location</h4>
                  <p className="text-xs text-stone-600 pt-1 font-light leading-relaxed">
                    Westfield International School, Klagon, Near Tema, Greater Accra Region, Ghana.
                  </p>
                </div>
              </div>

              {/* Phones */}
              <div className="flex items-start space-x-4 bg-white border border-stone-200 p-6">
                <div className="p-2.5 border border-[#002D72]/20 bg-[#002D72]/5 text-[#002D72] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#002D72]">Phone Numbers</h4>
                  <p className="text-xs text-stone-700 pt-1 font-semibold select-all">
                    +233 (0) 30 294 1515
                  </p>
                  <p className="text-xs text-stone-400 font-light select-all">
                    +233 (0) 55 125 4567
                  </p>
                </div>
              </div>

              {/* Emails & Office */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-4 bg-white border border-stone-200 p-5">
                  <div className="p-2 border border-[#002D72]/20 bg-[#002D72]/5 text-[#002D72] flex-shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[9px] font-bold uppercase tracking-widest text-[#002D72]">Email</h4>
                    <p className="text-[11px] text-stone-600 pt-0.5 font-light select-all truncate">
                      info@westfield.edu.gh
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-white border border-stone-200 p-5">
                  <div className="p-2 border border-[#002D72]/20 bg-[#002D72]/5 text-[#002D72] flex-shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[9px] font-bold uppercase tracking-widest text-[#002D72]">Hours</h4>
                    <p className="text-[11px] text-stone-700 pt-0.5 font-semibold">
                      Mon-Fri: 7AM - 4PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Web Map: Sharp, beautiful border */}
            <div className="border border-stone-200 h-64 lg:h-full min-h-[220px]">
              <iframe
                title="Westfield International School Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.218526550742!2d-0.0554853!3d5.656841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf8139dae61149%3A0xf45d15ed6fee5b7a!2sWestfield%20International%20School!5e0!3m2!1sen!2sgh!4v1717900000000!5m2!1sen!2sgh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Right Side: Interactive Contacts Message Form - ColSpan 7 */}
          <div className="lg:col-span-7 bg-white border border-stone-200 p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center space-x-2 text-[#002D72] mb-2 pb-2 border-b border-stone-100">
                  <Bookmark className="w-4 h-4 text-[#002D72]" />
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-stone-900">
                    Send Instant Office Query
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter legal name"
                      className="w-full bg-stone-50/55 border border-stone-250 focus:border-[#002D72] focus:bg-white focus:outline-none px-4 py-3 placeholder:text-stone-400 text-xs font-light transition-colors"
                    />
                  </div>
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full bg-stone-50/55 border border-stone-250 focus:border-[#002D72] focus:bg-white focus:outline-none px-4 py-3 placeholder:text-stone-400 text-xs font-light transition-colors"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+233 (0) ...."
                    className="w-full bg-stone-50/55 border border-stone-250 focus:border-[#002D72] focus:bg-white focus:outline-none px-4 py-3 placeholder:text-stone-400 text-xs font-light transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry (e.g. fee queries, school bus coverage to Tema...)"
                    className="w-full bg-stone-50/55 border border-stone-250 focus:border-[#002D72] focus:bg-white focus:outline-none px-4 py-3 placeholder:text-stone-400 text-xs font-light transition-colors"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-[#002D72] hover:bg-stone-900 text-white font-bold py-4 text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300"
                >
                  <Send className="w-4 h-4 text-[#FDB913]" />
                  <span>Send Message to Westfield</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-10 space-y-6">
                <div className="inline-flex items-center justify-center p-4 bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-12 h-12 text-[#002D72]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-normal text-stone-900">Inquiry Registered</h3>
                  <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
                    Thank you <strong className="text-[#002D72]">{formData.fullName}</strong>. Your message regarding Westfield International School has been captured by the admissions registry.
                  </p>
                </div>
                <p className="text-[10px] text-stone-400 italic font-mono">
                  An academic coordinator will respond to your contact ({formData.email}) or (+233) line shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-2.5 border border-stone-300 text-[10px] font-bold uppercase tracking-wider text-stone-500 hover:bg-stone-50 transition-all"
                  >
                    Send another query
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
