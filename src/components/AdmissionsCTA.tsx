import React, { useState } from 'react';
import { Calendar, CheckCircle2, ChevronRight, X, Award } from 'lucide-react';

export default function AdmissionsCTA() {
  const [isApplyWizardOpen, setIsApplyWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    selectedGrade: 'Primary 1',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    residentialAddress: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (wizardStep < 3) {
      setWizardStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (wizardStep > 1) {
      setWizardStep((prev) => prev - 1);
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setWizardStep(4);
  };

  const handleCloseWizard = () => {
    setIsApplyWizardOpen(false);
    setWizardStep(1);
    setFormData({
      studentName: '',
      dateOfBirth: '',
      selectedGrade: 'Primary 1',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      residentialAddress: '',
    });
  };

  return (
    <section id="admissions-cta" className="relative overflow-hidden bg-white scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Left Column: Cover Photo (Kingster style) */}
        <div className="lg:col-span-6 relative group overflow-hidden bg-stone-900 min-h-[350px] lg:min-h-auto">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200"
            alt="Apply to Westfield"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-[#001f52]/40 mix-blend-multiply hover:bg-transparent transition-all duration-300" />
        </div>

        {/* Right Column: Navy card content with admissions statement (Screenshot 3) */}
        <div className="lg:col-span-6 bg-[#002D72] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <span className="font-montserrat text-[#FDB913] text-base sm:text-lg tracking-wide block font-normal">
              Academic Year 2026/2027 applications are open
            </span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-bold leading-tight">
              Apply for Admission
            </h2>
          </div>

          <div className="w-12 h-[3px] bg-[#FDB913]" />

          <p className="font-montserrat text-[13px] sm:text-sm text-stone-200 leading-relaxed font-normal">
            We don’t just give students an education and experiences that set them up for success in a career. We help them succeed in their career—to discover a field they’re passionate about and dare to lead it. Secure your child's space today for a higher standard of tomorrow.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsApplyWizardOpen(true)}
              className="bg-[#FDB913] hover:bg-white hover:text-[#002D72] text-[#002D72] font-montserrat text-xs font-normal tracking-[0.2em] uppercase py-4 px-8 border-none transition-all duration-300 rounded-none inline-flex items-center justify-center space-x-2"
            >
              <span>Apply Now</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
            <a
              href="#contact"
              className="border border-white/40 hover:bg-white hover:text-[#002D72] text-white font-montserrat text-xs font-normal tracking-[0.2em] uppercase py-4 px-8 transition-all duration-300 rounded-none text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
      
      {/* Container below to keep existing layout and hide it */}
      <div className="hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        
        {/* Tiny visual callout */}
        <div className="inline-flex items-center space-x-2.5 border border-[#FDB913]/40 bg-[#FDB913]/5 py-1 px-3">
          <Calendar className="w-4 h-4 text-[#FDB913]" />
          <span className="font-sans text-[10px] font-semibold tracking-[0.25em] text-[#FDB913] uppercase">
            Enrollment Active • Academic Year 2026/2027
          </span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Admissions Open for the New Academic Year
          </h2>
          <p className="font-sans text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
            Join a community dedicated to academic excellence, creativity, leadership, and lifelong learning. Secure your child's space today for a brighter future.
          </p>
        </div>

        {/* Interactive Badges - Elegant Flat Lines */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-2 text-stone-300">
          <div className="flex items-center space-x-3 border border-stone-800 bg-stone-900/40 p-4 justify-center">
            <CheckCircle2 className="w-4 h-4 text-[#FDB913]" />
            <span className="text-xs font-medium tracking-wide">Limited Seat Availability</span>
          </div>
          <div className="flex items-center space-x-3 border border-stone-800 bg-stone-900/40 p-4 justify-center">
            <CheckCircle2 className="w-4 h-4 text-[#FDB913]" />
            <span className="text-xs font-medium tracking-wide">Dynamic dual British-BECE</span>
          </div>
          <div className="flex items-center space-x-3 border border-stone-800 bg-stone-900/40 p-4 justify-center">
            <CheckCircle2 className="w-4 h-4 text-[#FDB913]" />
            <span className="text-xs font-medium tracking-wide">Modern Admissions Desk</span>
          </div>
        </div>

        {/* Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={() => setIsApplyWizardOpen(true)}
            className="bg-[#002D72] hover:bg-white hover:text-stone-900 text-white font-bold px-8 py-4 text-xs uppercase tracking-widest transition-all duration-300"
          >
            Apply Online (Quick Form)
          </button>
          <a
            href="#contact"
            className="border border-stone-600 text-stone-300 hover:text-white hover:border-white font-bold px-8 py-4 text-xs uppercase tracking-widest transition-all inline-flex items-center justify-center space-x-2"
          >
            <span>Contact Admissions Office</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Multi-step Application Wizard Modal */}
        {isApplyWizardOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop overlay */}
            <div
              className="absolute inset-0 bg-[#0f0808]/85 backdrop-blur-sm transition-opacity"
              onClick={handleCloseWizard}
            />

            {/* Modal Container: Sharp corners matching Ashesi design */}
            <div className="relative bg-white border border-stone-300 max-w-lg w-full text-stone-900 shadow-2xl overflow-hidden z-10 animate-fadeIn">
              
              {/* Modal Header */}
              <div className="bg-stone-50 p-6 border-b border-stone-200 relative">
                <button
                  onClick={handleCloseWizard}
                  className="absolute top-4 right-4 p-2 bg-stone-200 hover:bg-[#002D72] text-stone-700 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="flex items-center space-x-2 text-[#002D72] mb-1">
                  <Award className="w-4 h-4" />
                  <span className="font-sans text-[9px] font-bold tracking-widest uppercase">
                    Westfield Online Registry & Admissions
                  </span>
                </div>
                
                <h3 className="font-serif text-lg sm:text-xl font-normal text-stone-900">
                  Admission Registration
                </h3>
                
                {wizardStep < 4 && (
                  <p className="text-[11px] text-stone-500 mt-1">
                    Step {wizardStep} of 3: {wizardStep === 1 ? 'Child Details' : wizardStep === 2 ? 'Parent Details' : 'Verify & Send'}
                  </p>
                )}
                
                {/* Progress Indicators */}
                {wizardStep < 4 && (
                  <div className="flex gap-2 mt-4">
                    <div className={`h-1 flex-grow ${wizardStep >= 1 ? 'bg-[#002D72]' : 'bg-stone-200'}`} />
                    <div className={`h-1 flex-grow ${wizardStep >= 2 ? 'bg-[#002D72]' : 'bg-stone-200'}`} />
                    <div className={`h-1 flex-grow ${wizardStep >= 3 ? 'bg-[#002D72]' : 'bg-stone-200'}`} />
                  </div>
                )}
              </div>

              {/* Modal Form Content */}
              <form onSubmit={handleSubmitApplication} className="p-6 space-y-4 max-h-[55vh] overflow-y-auto">
                {wizardStep === 1 && (
                  <div className="space-y-4 text-left">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#002D72] border-b border-stone-100 pb-2">
                      Child Information
                    </h4>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Child's Full Name</label>
                      <input
                        type="text"
                        name="studentName"
                        required
                        value={formData.studentName}
                        onChange={handleInputChange}
                        placeholder="Firstname Middlename Lastname"
                        className="w-full bg-stone-50 border border-stone-300 px-4 py-3 placeholder:text-stone-400 text-xs font-light"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Date of Birth</label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          required
                          value={formData.dateOfBirth}
                          onChange={handleInputChange}
                          className="w-full bg-stone-50 border border-stone-300 px-4 py-3 text-xs"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Requested Grade</label>
                        <select
                          name="selectedGrade"
                          value={formData.selectedGrade}
                          onChange={handleInputChange}
                          className="w-full bg-stone-50 border border-stone-300 px-4 py-3 text-xs text-stone-700"
                        >
                          <option value="Crèche">Crèche (Infant play groups)</option>
                          <option value="Nursery">Nursery</option>
                          <option value="Kindergarten">Kindergarten</option>
                          <option value="Primary 1">Primary 1</option>
                          <option value="Primary 3">Primary 3</option>
                          <option value="Primary 6">Primary 6</option>
                          <option value="Junior High 1">Junior High 1 (JHS 1)</option>
                          <option value="Junior High 3">Junior High 3 (JHS 3)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {wizardStep === 2 && (
                  <div className="space-y-4 text-left">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#002D72] border-b border-stone-100 pb-2">
                      Parent / Guardian Information
                    </h4>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Parent Full Name</label>
                      <input
                        type="text"
                        name="parentName"
                        required
                        value={formData.parentName}
                        onChange={handleInputChange}
                        placeholder="Mr. / Mrs. / Dr. Full Name"
                        className="w-full bg-stone-50 border border-stone-300 px-4 py-3 placeholder:text-stone-400 text-xs font-light"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Phone Number</label>
                        <input
                          type="tel"
                          name="parentPhone"
                          required
                          value={formData.parentPhone}
                          onChange={handleInputChange}
                          placeholder="+233 (0) XX XXX XXX"
                          className="w-full bg-stone-50 border border-stone-300 px-4 py-3 placeholder:text-stone-400 text-xs font-light"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Email Address</label>
                        <input
                          type="email"
                          name="parentEmail"
                          required
                          value={formData.parentEmail}
                          onChange={handleInputChange}
                          placeholder="parent@mail.com"
                          className="w-full bg-stone-50 border border-stone-300 px-4 py-3 placeholder:text-stone-400 text-xs font-light"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Residential Zone</label>
                      <input
                        type="text"
                        name="residentialAddress"
                        required
                        value={formData.residentialAddress}
                        onChange={handleInputChange}
                        placeholder="Residential Suburb & Street (e.g. Klagon, Tema Community 3)"
                        className="w-full bg-stone-50 border border-stone-300 px-4 py-3 placeholder:text-stone-400 text-xs font-light"
                      />
                    </div>
                  </div>
                )}

                {wizardStep === 3 && (
                  <div className="space-y-4 text-left">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#002D72] border-b border-stone-100 pb-2">
                      Review & Submit
                    </h4>
                    
                    <div className="p-4 bg-stone-50 border border-stone-200 space-y-2 text-xs text-stone-700">
                      <p><strong className="text-[#002D72] font-semibold">Student Scope:</strong> {formData.studentName} ({formData.dateOfBirth})</p>
                      <p><strong className="text-[#002D72] font-semibold">Requested Entry Level:</strong> {formData.selectedGrade}</p>
                      <p><strong className="text-[#002D72] font-semibold">Parent Guardian Contact:</strong> {formData.parentName}</p>
                      <p><strong className="text-[#002D72] font-semibold">Phone:</strong> {formData.parentPhone}</p>
                      <p><strong className="text-[#002D72] font-semibold">Email:</strong> {formData.parentEmail}</p>
                      <p><strong className="text-[#002D72] font-semibold">Residential Zone:</strong> {formData.residentialAddress}</p>
                    </div>

                    <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                      By submitting this form, you trigger immediate placement queuing. Our admissions officers will review and contact you within 24 working hours to arrange entry interviews and school site exploration.
                    </p>
                  </div>
                )}

                {wizardStep === 4 && (
                  <div className="text-center py-6 space-y-4">
                    <div className="inline-flex items-center justify-center p-4 bg-stone-50 border border-stone-200 text-emerald-600">
                      <CheckCircle2 className="w-12 h-12 text-[#002D72]" />
                    </div>
                    
                    <div className="space-y-2">
                       <h4 className="font-serif text-2xl font-normal text-stone-900">Application Queued</h4>
                      <p className="text-xs text-stone-500 px-4 leading-relaxed max-w-sm mx-auto font-light">
                        Thank you, <span className="text-stone-900 font-semibold">{formData.parentName}</span>! Your entry registry request for <span className="text-stone-900 font-semibold">{formData.studentName}</span> has been stored.
                      </p>
                    </div>
                    
                    <p className="text-xs text-[#002D72] font-medium font-mono">
                      Check your inbox ({formData.parentEmail}) shortly.
                    </p>
                  </div>
                )}

                {/* Wizard Control Action bar */}
                <div className="pt-4 border-t border-stone-200 flex gap-3 justify-end">
                  {wizardStep > 1 && wizardStep < 4 && (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-4 py-2 border border-stone-300 text-stone-700 text-xs font-bold uppercase hover:bg-stone-50"
                    >
                      Back
                    </button>
                  )}

                  {wizardStep < 3 && (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={wizardStep === 1 && !formData.studentName}
                      className="bg-[#002D72] text-white hover:bg-[#001f52] font-bold px-6 py-2.5 text-xs uppercase tracking-wide disabled:opacity-40"
                    >
                      Next Step
                    </button>
                  )}

                  {wizardStep === 3 && (
                    <button
                      type="submit"
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-8 py-2.5 text-xs uppercase tracking-widest border border-emerald-900"
                    >
                      Submit Online Registry
                    </button>
                  )}

                  {wizardStep === 4 && (
                    <button
                      type="button"
                      onClick={handleCloseWizard}
                      className="bg-[#002D72] text-white hover:bg-[#001f52] font-bold px-6 py-2.5 text-xs uppercase tracking-widest"
                    >
                      Close Wizard
                    </button>
                  )}
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
