import React, { useState, useRef } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const OTP_LENGTH = 6;
const EXPECTED_OTP = '000000';

export const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, login, register, checkUserByPhone } = useAuth();

  // Steps: 'phone' -> 'otp' -> (if new user) 'register_details'
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [isChecking, setIsChecking] = useState(false);
  const [existingUser, setExistingUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const otpRefs = useRef([]);

  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    pincode: '',
    city: '',
    addressLine: ''
  });

  if (!isAuthModalOpen) return null;

  const resetModal = () => {
    setStep('phone');
    setPhone('');
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setExistingUser(null);
    setErrorMsg('');
    setProfileForm({ name: '', email: '', pincode: '', city: '', addressLine: '' });
  };

  const handleClose = () => {
    resetModal();
    closeAuthModal();
  };

  const handleCrossClick = () => {
    setErrorMsg('');
    if (step === 'register_details') {
      setStep('otp');
      return;
    }
    if (step === 'otp') {
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setStep('phone');
      return;
    }
    handleClose();
  };

  // Step 1: Check if phone is already registered, then move to OTP
  const handlePhoneContinue = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');
    setIsChecking(true);
    try {
      const result = await checkUserByPhone(cleanPhone);
      setExistingUser(result?.exists ? (result.user || { phone: cleanPhone }) : null);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setStep('otp');
    } catch {
      setExistingUser(null);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setStep('otp');
    } finally {
      setIsChecking(false);
    }
  };

  const handleOtpBoxChange = (idx, rawVal) => {
    const digitsOnly = rawVal.replace(/\D/g, '');
    if (!digitsOnly) {
      const next = [...otpDigits];
      next[idx] = '';
      setOtpDigits(next);
      return;
    }
    if (digitsOnly.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < OTP_LENGTH - idx && i < digitsOnly.length; i++) {
        next[idx + i] = digitsOnly[i];
      }
      setOtpDigits(next);
      const focusIdx = Math.min(OTP_LENGTH - 1, idx + digitsOnly.length);
      otpRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[idx] = digitsOnly[0];
    setOtpDigits(next);
    if (idx < OTP_LENGTH - 1) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      const next = [...otpDigits];
      next[idx - 1] = '';
      setOtpDigits(next);
      otpRefs.current[idx - 1]?.focus();
    }
  };

  // Step 2: Verify 6-digit OTP against EXPECTED_OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const cleanOtp = otpDigits.join('');
    if (cleanOtp.length < OTP_LENGTH) {
      setErrorMsg('Please enter the 6-digit OTP.');
      return;
    }
    if (cleanOtp !== EXPECTED_OTP) {
      setErrorMsg('Invalid OTP. Please try again.');
      return;
    }

    setErrorMsg('');
    const cleanPhone = phone.replace(/\D/g, '');

    if (existingUser) {
      login(cleanPhone, existingUser.name);
      resetModal();
    } else {
      setStep('register_details');
    }
  };

  // Step 3 (New User Only): Save details and complete registration
  const handleCompleteRegistration = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    setErrorMsg('');
    const cleanPhone = phone.replace(/\D/g, '');
    register({
      phone: cleanPhone,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      pincode: profileForm.pincode.trim(),
      city: profileForm.city.trim(),
      addressLine: profileForm.addressLine.trim()
    });
    resetModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Clean Modern Modal Card */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5D9C5] z-10 overflow-hidden animate-fade-in">
        
        {/* Top Bar */}
        <div className="px-6 pt-6 pb-4 border-b border-[#EFE7DA] flex items-start justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1F110B]">
              {step === 'phone' && 'Sign In'}
              {step === 'otp' && 'Verify OTP'}
              {step === 'register_details' && 'Complete Your Profile'}
            </h3>
            <p className="text-sm text-[#6E5246] mt-1">
              {step === 'phone' && 'Enter your mobile number to continue.'}
              {step === 'otp' && 'Enter OTP'}
              {step === 'register_details' && 'Add your details to finish.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCrossClick}
            className="w-8 h-8 rounded-full hover:bg-[#FAF6EE] flex items-center justify-center text-[#6E5246] hover:text-[#1F110B] transition-colors cursor-pointer"
            aria-label={step === 'phone' ? 'Close' : 'Back'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {errorMsg}
            </div>
          )}

          {/* STEP 1: MOBILE NUMBER */}
          {step === 'phone' && (
            <form onSubmit={handlePhoneContinue} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3B32] uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <div className="flex items-center border border-[#D8C7B4] focus-within:border-[#B45309] focus-within:ring-2 focus-within:ring-[#B45309]/15 rounded-xl bg-[#FDFBF7] px-3.5 py-3 transition-all">
                  <span className="text-sm font-semibold text-[#1F110B] pr-3 border-r border-[#E5D9C5] select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full pl-3 bg-transparent text-base font-medium text-[#1F110B] placeholder-[#9E8B7B] focus:outline-none"
                    autoFocus
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isChecking || phone.length < 10}
                className="w-full bg-[#2D1810] hover:bg-[#43251A] disabled:opacity-50 text-white font-semibold text-sm py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{isChecking ? 'Checking...' : 'Continue'}</span>
                {!isChecking && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          )}

          {/* STEP 2: VERIFY 6-DIGIT OTP */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} autoComplete="off" className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#6E5246] bg-[#FAF6EE] px-3.5 py-2.5 rounded-xl border border-[#E5D9C5]">
                <span className="font-semibold text-[#1F110B] tabular-nums">+91 {phone}</span>
                <button
                  type="button"
                  onClick={() => { setStep('phone'); setOtpDigits(Array(OTP_LENGTH).fill('')); setErrorMsg(''); }}
                  className="text-[#B45309] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3 h-3" /> Change
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3B32] mb-2">
                  Enter OTP
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => { otpRefs.current[idx] = el; }}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleOtpBoxChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      autoFocus={idx === 0}
                      className="w-full h-12 border border-[#D8C7B4] focus:border-[#B45309] focus:ring-2 focus:ring-[#B45309]/15 rounded-xl bg-[#FDFBF7] text-center text-lg font-semibold text-[#1F110B] tabular-nums focus:outline-none"
                      aria-label={`OTP digit ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2D1810] hover:bg-[#43251A] text-white font-semibold text-sm py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{existingUser ? 'Verify & Sign In' : 'Verify & Continue'}</span>
              </button>
            </form>
          )}

          {/* STEP 3: NEW USER REGISTRATION DETAILS (AUTO-ROUTED WHEN NOT REGISTERED) */}
          {step ==='register_details'&& (
            <form onSubmit={handleCompleteRegistration} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#4A3B32] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full border border-[#D8C7B4] focus:border-[#B45309] rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F110B] focus:outline-none"
                  autoFocus
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3B32] mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={profileForm.pincode}
                    onChange={(e) => setProfileForm({ ...profileForm, pincode: e.target.value.replace(/\D/g,'') })}
                    placeholder="e.g. 332001"
                    className="w-full border border-[#D8C7B4] focus:border-[#B45309] rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F110B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3B32] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                    placeholder="City"
                    className="w-full border border-[#D8C7B4] focus:border-[#B45309] rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F110B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3B32] mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-[#D8C7B4] focus:border-[#B45309] rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#1F110B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2D1810] hover:bg-[#43251A] text-white font-semibold text-sm py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
              >
                <span>Create Account & Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
