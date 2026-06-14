'use client';

import { useState, useEffect, useRef } from 'react';
import { Globe, ChevronDown, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Script from 'next/script';

type Language = 'en' | 'hi';

const translations = {
  en: {
    title: "Unlimited movies, shows, and more",
    subtitle: "Starts at ₹149. Cancel at any time.",
    desc: "Ready to watch? Enter your email to create or restart your membership.",
    emailPlaceholder: "Email address",
    passwordPlaceholder: "Password",
    usernamePlaceholder: "Username",
    getStarted: "Get Started",
    signIn: "Sign In",
    signUp: "Sign Up",
    rememberMe: "Remember me",
    needHelp: "Need help?",
    newToCinegram: "New to Cinegram?",
    alreadyMember: "Already have an account?",
    signUpNow: "Sign up now.",
    signInNow: "Sign in now.",
    recaptchaNote: "This page is protected by Google reCAPTCHA to ensure you're not a bot.",
    learnMore: "Learn more.",
    errorEmail: "Please enter a valid email address.",
    errorPassword: "Your password must contain between 4 and 60 characters.",
    errorUsername: "Username must be at least 3 characters.",
    signInTitle: "Sign In",
    signUpTitle: "Sign Up",
    questions: "Questions? Call 000-800-919-1694",
    faq: "FAQ",
    helpCenter: "Help Center",
    terms: "Terms of Use",
    privacy: "Privacy",
    cookie: "Cookie Preferences",
    corporate: "Corporate Information",
  },
  hi: {
    title: "अनलिमिटेड फ़िल्में, टीवी शो और बहुत कुछ",
    subtitle: "₹149 से शुरू। जब चाहें कैंसल करें।",
    desc: "देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या रीस्टार्ट करने के लिए अपना ईमेल डालें।",
    emailPlaceholder: "ईमेल एड्रेस",
    passwordPlaceholder: "पासवर्ड",
    usernamePlaceholder: "यूज़रनेम",
    getStarted: "शुरू करें",
    signIn: "साइन इन करें",
    signUp: "साइन अप करें",
    rememberMe: "मुझे याद रखें",
    needHelp: "क्या आपको मदद चाहिए?",
    newToCinegram: "Cinegram पर नए हैं?",
    alreadyMember: "पहले से ही खाता है?",
    signUpNow: "अभी साइन अप करें।",
    signInNow: "अभी साइन इन करें।",
    recaptchaNote: "यह पेज Google reCAPTCHA द्वारा सुरक्षित है ताकि यह पक्का हो सके कि आप रोबोट नहीं हैं।",
    learnMore: "और जानें।",
    errorEmail: "कृपया एक मान्य ईमेल पता दर्ज करें।",
    errorPassword: "आपका पासवर्ड 4 से 60 अक्षरों के बीच होना चाहिए।",
    errorUsername: "यूज़रनेम कम से कम 3 अक्षरों का होना चाहिए।",
    signInTitle: "साइन इन करें",
    signUpTitle: "साइन अप करें",
    questions: "कोई सवाल है? 000-800-919-1694 पर कॉल करें",
    faq: "सामान्य प्रश्न (FAQ)",
    helpCenter: "सहायता केंद्र",
    terms: "उपयोग की शर्तें",
    privacy: "गोपनीयता",
    cookie: "कुकी प्राथमिकताएं",
    corporate: "कॉर्पोरेट जानकारी",
  }
};

export default function RootLoginPage() {
  const [authMode, setAuthMode] = useState<'landing' | 'signin' | 'signup'>('landing');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [generalError, setGeneralError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  const initVanta = () => {
    if (!vantaEffect && typeof window !== 'undefined' && (window as any).VANTA) {
      const effect = (window as any).VANTA.BIRDS({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color1: 0x533535,
        birdSize: 2.00,
        backgroundAlpha: 0.0
      });
      setVantaEffect(effect);
    }
  };

  useEffect(() => {
    initVanta();
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  // If user is already logged in, redirect them to /home directly
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      window.location.href = '/home';
    }
  }, []);

  const t = translations[language];

  const validateEmail = (emailStr: string) => {
    return /\S+@\S+\.\S+/.test(emailStr);
  };

  const handleGetStartedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setEmailError(t.errorEmail);
    } else if (!validateEmail(email)) {
      setEmailError(t.errorEmail);
    } else {
      setEmailError('');
      setAuthMode('signup');
    }
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setSuccessMessage('');
    let valid = true;

    if (!email) {
      setEmailError(t.errorEmail);
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password || password.length < 4 || password.length > 60) {
      setPasswordError(t.errorPassword);
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrUsername: email, password })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setGeneralError(data.error || 'Login failed.');
        setLoading(false);
      } else {
        localStorage.setItem('user', JSON.stringify(data.user));
        setSuccessMessage('Login successful! Redirecting...');
        setTimeout(() => {
          window.location.href = '/home';
        }, 1000);
      }
    } catch (err) {
      setGeneralError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setSuccessMessage('');
    let valid = true;

    if (!username || username.length < 3) {
      setUsernameError(t.errorUsername);
      valid = false;
    } else {
      setUsernameError('');
    }

    if (!email || !validateEmail(email)) {
      setEmailError(t.errorEmail);
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password || password.length < 4 || password.length > 60) {
      setPasswordError(t.errorPassword);
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setGeneralError(data.error || 'Signup failed.');
        setLoading(false);
      } else {
        // Auto-login after signup
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emailOrUsername: email, password })
        });
        const loginData = await loginRes.json();
        if (loginRes.ok && !loginData.error) {
          localStorage.setItem('user', JSON.stringify(loginData.user));
        }
        setSuccessMessage('Account created successfully! Redirecting...');
        setTimeout(() => {
          window.location.href = '/home';
        }, 1500);
      }
    } catch (err) {
      setGeneralError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const resetFields = () => {
    setEmail('');
    setPassword('');
    setUsername('');
    setEmailError('');
    setPasswordError('');
    setUsernameError('');
    setGeneralError('');
    setSuccessMessage('');
  };

  return (
    <>
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js" strategy="beforeInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.birds.min.js" strategy="beforeInteractive" onLoad={initVanta} />
      
      <div ref={vantaRef} className="relative min-h-screen w-full flex flex-col justify-between bg-black overflow-x-hidden font-sans select-none -mt-16 pt-16">
      {/* Background Image Layer with fallbacks */}
      <div className="absolute inset-0 z-0 bg-neutral-900">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70 transition-opacity duration-700" 
          style={{ 
            backgroundImage: "url('/login-bg.jpg')",
          }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/60" />
        <div 
          className="absolute inset-0 hidden sm:block pointer-events-none" 
          style={{ 
            background: 'radial-gradient(circle, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.65) 100%)' 
          }} 
        />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full px-6 md:px-16 py-6 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent">
        <button 
          onClick={() => {
            setAuthMode('landing');
            resetFields();
          }}
          className="text-[#e50914] font-black tracking-tighter text-2xl md:text-4xl transition-transform hover:scale-105 duration-200 bg-transparent border-none outline-none cursor-pointer"
        >
          CINEGRAM
        </button>

        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="relative flex items-center bg-black/50 border border-zinc-650 rounded-md text-white hover:bg-black/70 transition-colors">
            <Globe className="w-4 h-4 ml-3 text-zinc-300 pointer-events-none absolute" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent border-none text-sm text-white pl-9 pr-8 py-1.5 focus:outline-none cursor-pointer appearance-none font-medium"
            >
              <option value="en" className="bg-zinc-900 text-white">English</option>
              <option value="hi" className="bg-zinc-900 text-white">हिन्दी</option>
            </select>
            <ChevronDown className="w-4 h-4 mr-3 absolute right-0 pointer-events-none text-zinc-300" />
          </div>

          {/* Top-Right Sign In / Sign Up button */}
          {authMode === 'landing' && (
            <button
              onClick={() => {
                setAuthMode('signin');
                resetFields();
              }}
              className="bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-semibold text-sm px-4 py-1.5 rounded transition-colors cursor-pointer"
            >
              {t.signIn}
            </button>
          )}
          {authMode === 'signin' && (
            <button
              onClick={() => {
                setAuthMode('signup');
                resetFields();
              }}
              className="bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-semibold text-sm px-4 py-1.5 rounded transition-colors cursor-pointer"
            >
              {t.signUp}
            </button>
          )}
          {authMode === 'signup' && (
            <button
              onClick={() => {
                setAuthMode('signin');
                resetFields();
              }}
              className="bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-semibold text-sm px-4 py-1.5 rounded transition-colors cursor-pointer"
            >
              {t.signIn}
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-12 md:py-20">
        {authMode === 'landing' && (
          /* Landing Page View */
          <div className="max-w-4xl text-center flex flex-col items-center justify-center animate-fade-in">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {t.title}
            </h1>
            <p className="text-lg sm:text-2xl font-medium text-zinc-100 mt-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              {t.subtitle}
            </p>
            <p className="text-base sm:text-xl text-zinc-200 mt-6 max-w-2xl px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
              {t.desc}
            </p>

            <div className="w-full mt-8">
              <form onSubmit={handleGetStartedSubmit} className="w-full">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch justify-center w-full max-w-2xl mx-auto px-4">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      className={`w-full bg-black/45 backdrop-blur-sm border ${
                        emailError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-500 focus:border-white focus:ring-white'
                      } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-black/60 focus:outline-none transition-all peer placeholder-transparent h-14 sm:h-16`}
                      placeholder=" "
                      id="landing-email"
                    />
                    <label 
                      htmlFor="landing-email"
                      className="absolute left-4 top-4 text-zinc-400 text-sm sm:text-base pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 sm:peer-placeholder-shown:top-5 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                    >
                      {t.emailPlaceholder}
                    </label>
                  </div>
                  <button 
                    type="submit" 
                    className="bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-bold text-lg sm:text-xl md:text-2xl px-6 md:px-8 py-3.5 sm:py-4 rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-lg"
                  >
                    {t.getStarted}
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
                {emailError && (
                  <p className="text-[#e50914] text-sm text-center sm:text-left max-w-2xl mx-auto mt-2 px-6 font-medium flex items-center justify-center sm:justify-start gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#e50914]" />
                    {emailError}
                  </p>
                )}
              </form>
            </div>
          </div>
        )}

        {authMode === 'signin' && (
          /* Sign In Card View */
          <div className="w-full max-w-[450px] bg-black/80 px-6 py-10 sm:p-16 rounded-lg border border-zinc-800/40 backdrop-blur-md shadow-2xl animate-scale-up">
            <h2 className="text-3xl font-bold text-white mb-7">{t.signInTitle}</h2>

            {generalError && (
              <div className="bg-red-900/50 border border-red-500/50 text-red-200 text-sm px-4 py-2.5 rounded-md mb-4 font-medium">
                {generalError}
              </div>
            )}

            {successMessage && (
              <div className="bg-green-950/50 border border-green-500/50 text-green-200 text-sm px-4 py-2.5 rounded-md mb-4 font-medium">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSignInSubmit} className="space-y-4">
              {/* Email / Username Input */}
              <div className="relative w-full">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  className={`w-full bg-[#161616]/80 border ${
                    emailError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-700 focus:border-white focus:ring-white'
                  } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-[#202020]/80 focus:outline-none transition-all peer placeholder-transparent h-14`}
                  placeholder=" "
                  id="signin-email"
                />
                <label 
                  htmlFor="signin-email"
                  className="absolute left-4 top-4 text-zinc-400 text-sm pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {t.emailPlaceholder} (or Username)
                </label>
                {emailError && (
                  <p className="text-[#e50914] text-xs mt-1 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {emailError}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div className="relative w-full">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  className={`w-full bg-[#161616]/80 border ${
                    passwordError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-700 focus:border-white focus:ring-white'
                  } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-[#202020]/80 focus:outline-none transition-all peer placeholder-transparent h-14`}
                  placeholder=" "
                  id="signin-password"
                />
                <label 
                  htmlFor="signin-password"
                  className="absolute left-4 top-4 text-zinc-400 text-sm pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {t.passwordPlaceholder}
                </label>
                {passwordError && (
                  <p className="text-[#e50914] text-xs mt-1 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {passwordError}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-bold text-base h-12 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>{t.signIn}</span>
                )}
              </button>

              <div className="flex justify-between items-center text-sm text-zinc-400 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    defaultChecked
                    className="rounded bg-zinc-800 border-zinc-700 text-[#e50914] focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer accent-[#e50914]" 
                  />
                  <span>{t.rememberMe}</span>
                </label>
                <a href="#" className="hover:underline hover:text-zinc-300 transition-colors">{t.needHelp}</a>
              </div>
            </form>

            <div className="mt-8 text-zinc-400 space-y-4">
              <p>
                {t.newToCinegram}{' '}
                <button 
                  onClick={() => {
                    setAuthMode('signup');
                    resetFields();
                  }}
                  className="text-white hover:underline font-medium cursor-pointer"
                >
                  {t.signUpNow}
                </button>
              </p>
              <p className="text-xs text-zinc-500 leading-normal">
                {t.recaptchaNote}{' '}
                <a href="#" className="text-[#0071eb] hover:underline">{t.learnMore}</a>
              </p>
            </div>
          </div>
        )}

        {authMode === 'signup' && (
          /* Sign Up Card View */
          <div className="w-full max-w-[450px] bg-black/80 px-6 py-10 sm:p-16 rounded-lg border border-zinc-800/40 backdrop-blur-md shadow-2xl animate-scale-up">
            <h2 className="text-3xl font-bold text-white mb-7">{t.signUpTitle}</h2>

            {generalError && (
              <div className="bg-red-900/50 border border-red-500/50 text-red-200 text-sm px-4 py-2.5 rounded-md mb-4 font-medium">
                {generalError}
              </div>
            )}
            
            {successMessage && (
              <div className="bg-green-950/50 border border-green-500/50 text-green-200 text-sm px-4 py-2.5 rounded-md mb-4 font-medium">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              {/* Username Input */}
              <div className="relative w-full">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (usernameError) setUsernameError('');
                  }}
                  className={`w-full bg-[#161616]/80 border ${
                    usernameError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-700 focus:border-white focus:ring-white'
                  } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-[#202020]/80 focus:outline-none transition-all peer placeholder-transparent h-14`}
                  placeholder=" "
                  id="signup-username"
                />
                <label 
                  htmlFor="signup-username"
                  className="absolute left-4 top-4 text-zinc-400 text-sm pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {t.usernamePlaceholder}
                </label>
                {usernameError && (
                  <p className="text-[#e50914] text-xs mt-1 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {usernameError}
                  </p>
                )}
              </div>

              {/* Email Input */}
              <div className="relative w-full">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  className={`w-full bg-[#161616]/80 border ${
                    emailError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-700 focus:border-white focus:ring-white'
                  } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-[#202020]/80 focus:outline-none transition-all peer placeholder-transparent h-14`}
                  placeholder=" "
                  id="signup-email"
                />
                <label 
                  htmlFor="signup-email"
                  className="absolute left-4 top-4 text-zinc-400 text-sm pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {t.emailPlaceholder}
                </label>
                {emailError && (
                  <p className="text-[#e50914] text-xs mt-1 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {emailError}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div className="relative w-full">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  className={`w-full bg-[#161616]/80 border ${
                    passwordError ? 'border-[#e50914] focus:ring-[#e50914]' : 'border-zinc-700 focus:border-white focus:ring-white'
                  } focus:ring-1 rounded px-4 pt-6 pb-2 text-white hover:bg-[#202020]/80 focus:outline-none transition-all peer placeholder-transparent h-14`}
                  placeholder=" "
                  id="signup-password"
                />
                <label 
                  htmlFor="signup-password"
                  className="absolute left-4 top-4 text-zinc-400 text-sm pointer-events-none transition-all duration-200 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {t.passwordPlaceholder}
                </label>
                {passwordError && (
                  <p className="text-[#e50914] text-xs mt-1 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {passwordError}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#e50914] text-white hover:bg-[#c11119] active:bg-[#b20710] font-bold text-base h-12 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing Up...</span>
                  </>
                ) : (
                  <span>{t.signUp}</span>
                )}
              </button>
            </form>

            <div className="mt-8 text-zinc-400 space-y-4">
              <p>
                {t.alreadyMember}{' '}
                <button 
                  onClick={() => {
                    setAuthMode('signin');
                    resetFields();
                  }}
                  className="text-white hover:underline font-medium cursor-pointer"
                >
                  {t.signInNow}
                </button>
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-black/85 border-t border-zinc-900 py-10 px-6 md:px-16 text-zinc-400 text-sm">
        <div className="max-w-5xl mx-auto">
          <p className="mb-6 hover:underline cursor-pointer">{t.questions}</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.faq}</a>
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.helpCenter}</a>
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.terms}</a>
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.privacy}</a>
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.cookie}</a>
            <a href="#" className="hover:underline text-xs sm:text-sm">{t.corporate}</a>
          </div>

          <p className="text-xs text-zinc-500">© 2026 Cinegram Clone. Crafted for visual excellence.</p>
        </div>
      </footer>

      {/* Custom Keyframe Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
    </>
  );
}
