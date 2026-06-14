'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, LogOut, ChevronDown, User, Heart, Film, Tv, Flame, HomeIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    // Scroll listener for premium glassmorphism
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUsername(parsed.username);
      } catch (e) {
        // Ignore
      }
    }

    // Bulletproof client-side query param listener
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(params.get('tab') || 'home');
    };
    
    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    
    const originalPushState = window.history.pushState;
    window.history.pushState = function(...args) {
      originalPushState.apply(this, args);
      handleUrlChange();
    };
    
    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(this, args);
      handleUrlChange();
    };

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handleUrlChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, [pathname]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClose = () => setShowDropdown(false);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem('user');
    setUsername(null);
    setShowDropdown(false);
    
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      // Ignore
    }
    
    router.push('/');
  };

  // Hide main navbar on the login/landing page to use a custom specialized header
  if (pathname === '/') {
    return null;
  }

  const handleTabClick = (tab: string) => {
    router.push(`/home?tab=${tab}`);
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 py-3 ${
        isScrolled 
          ? 'bg-black/85 backdrop-blur-xl border-b border-zinc-900/60 shadow-[0_10px_30px_rgba(0,0,0,0.9)]' 
          : 'bg-gradient-to-b from-black/95 via-black/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Left Area (Branding + Navigation Links) */}
          <div className="flex items-center gap-10">
            <Link 
              href="/home?tab=home" 
              className="flex-shrink-0 flex items-center gap-2 text-[#e50914] font-black text-2xl tracking-tighter hover:scale-103 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(229,9,20,0.45)] select-none"
            >
              CINEGRAM
            </Link>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { id: 'home', label: 'Home', icon: HomeIcon },
                { id: 'tv', label: 'TV Shows', icon: Tv },
                { id: 'movies', label: 'Movies', icon: Film },
                { id: 'popular', label: 'New & Popular', icon: Flame },
                { id: 'mylist', label: 'My List', icon: Heart },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`flex items-center gap-1.5 transition-all duration-300 text-sm font-medium relative py-1 border-none bg-transparent cursor-pointer outline-none ${
                      isActive 
                        ? 'text-white' 
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110 text-[#e50914]' : 'opacity-70'}`} />
                    <span>{tab.label}</span>
                    
                    {/* Active Underline Glow */}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-[#e50914] to-red-500 rounded-full shadow-[0_0_10px_#e50914] animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Right Area (Search + User Menu) */}
          <div className="flex items-center gap-6">
            <Link 
              href="/search" 
              className="text-zinc-300 hover:text-white transition-all duration-300 hover:scale-110 p-1.5 hover:bg-zinc-800/40 rounded-full" 
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>
            
            {/* User Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(!showDropdown);
                }}
                className="flex items-center gap-2 group focus:outline-none bg-transparent border-none cursor-pointer outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e50914] to-red-700 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(229,9,20,0.3)] ring-2 ring-transparent group-hover:ring-white/20 transition-all duration-300 select-none">
                  {username ? username.substring(0, 2).toUpperCase() : 'U'}
                </div>
                <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-3 w-52 bg-zinc-950/95 backdrop-blur-xl border border-zinc-800/80 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] py-2 z-50 animate-scale-up">
                  {username && (
                    <div className="px-4 py-3 border-b border-zinc-900 text-sm text-zinc-400 font-normal">
                      Signed in as <br />
                      <span className="text-white font-semibold flex items-center gap-1.5 mt-1">
                        <User className="w-3.5 h-3.5 text-[#e50914]" />
                        {username}
                      </span>
                    </div>
                  )}
                  
                  <button
                    onClick={() => handleTabClick('mylist')}
                    className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-900/60 hover:text-white transition-colors flex items-center gap-2.5 cursor-pointer bg-transparent border-none"
                  >
                    <Heart className="w-4 h-4 text-[#e50914]" />
                    My List
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-sm text-zinc-400 hover:bg-[#e50914]/10 hover:text-red-400 transition-colors flex items-center gap-2.5 border-t border-zinc-900/60 cursor-pointer bg-transparent"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation bottom bar or quick bar - lets add a dynamic quick-links bar for mobile users */}
      <div className="md:hidden flex items-center justify-around w-full mt-3 px-4 border-t border-zinc-900/40 pt-2 pb-0.5">
        {[
          { id: 'home', label: 'Home', icon: HomeIcon },
          { id: 'tv', label: 'TV Shows', icon: Tv },
          { id: 'movies', label: 'Movies', icon: Film },
          { id: 'mylist', label: 'My List', icon: Heart },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex flex-col items-center gap-0.5 transition-all text-[10px] font-semibold bg-transparent border-none cursor-pointer outline-none ${
                isActive ? 'text-[#e50914]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'opacity-70'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95) translateY(-5px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-scale-up {
          animation: scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </nav>
  );
}
