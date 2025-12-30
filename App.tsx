
import React, { useState, useEffect } from 'react';
import { ChatView } from './components/ChatView';
import { ProfileView } from './components/ProfileView';
import { ReelsView } from './components/ReelsView';
import { ShopView } from './components/ShopView';
import { PhotoFeedView } from './components/PhotoFeedView';
import { LiveView } from './components/LiveView';
import { ImageGenView } from './components/ImageGenView';
import { AuthView } from './components/AuthView';
import { OnboardingView } from './components/OnboardingView';
import { ApiKeyWrapper } from './components/ApiKeyWrapper';
import { AppMode, UserPost } from './types';

function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.AUTH);
  const [crisexBalance, setCrisexBalance] = useState(1250);
  const [userImages] = useState<string[]>([]);
  const [userPosts, setUserPosts] = useState<UserPost[]>([]);
  const [showCreate, setShowCreate] = useState(false);

  // Sincronização básica persistente (localStorage) para fins de demonstração
  useEffect(() => {
    const saved = localStorage.getItem('crisex_balance');
    if (saved) setCrisexBalance(Number(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('crisex_balance', crisexBalance.toString());
  }, [crisexBalance]);

  const handlePostCreated = (post: UserPost) => {
    setUserPosts(prev => [post, ...prev]);
    setShowCreate(false);
  };

  const NavItem = ({ target, icon, label, badgeCount }: { target: AppMode; icon: React.ReactNode; label: string; badgeCount?: number }) => {
    const isActive = mode === target;
    const activeColor = "#E91E63"; // Lovely Pink
    
    return (
      <button
        onClick={() => { setMode(target); setShowCreate(false); }}
        className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 relative ${isActive ? 'opacity-100' : 'opacity-40 text-tinder-gray'}`}
        style={{ color: isActive ? activeColor : 'inherit' }}
      >
        <div className={`mb-1 transition-transform ${isActive ? 'scale-110' : 'scale-100'}`}>
          {icon}
        </div>
        <span className={`text-[8px] font-black tracking-tighter uppercase ${isActive ? 'opacity-100' : 'opacity-60'}`}>
          {label}
        </span>
        {badgeCount !== undefined && badgeCount > 0 && (
          <div className="absolute top-1 right-1/4 bg-primary text-white text-[7px] font-bold px-1 rounded-full border-2 border-white min-w-[14px] h-[14px] flex items-center justify-center">
            {badgeCount}
          </div>
        )}
      </button>
    );
  };

  if (mode === AppMode.AUTH) {
    return <AuthView onSuccess={() => setMode(AppMode.ONBOARDING)} />;
  }

  if (mode === AppMode.ONBOARDING) {
    return <OnboardingView onComplete={() => setMode(AppMode.FEED)} />;
  }

  const showHeader = (mode !== AppMode.LIVE && mode !== AppMode.REELS) || mode === AppMode.PROFILE || showCreate;

  return (
    <ApiKeyWrapper>
      <div className="flex flex-col h-screen w-screen bg-white text-gray-900 font-sans overflow-hidden">
        
        {showHeader && (
          <header className="h-16 flex items-center justify-between px-6 border-b border-gray-100 shrink-0 bg-white/80 backdrop-blur-md z-50 animate-fade-in">
            <div 
              className="flex items-center space-x-1.5 cursor-pointer active:scale-95 transition-transform"
              onClick={() => { setMode(AppMode.FEED); setShowCreate(false); }}
            >
              <div className="w-6 h-6 rounded-full gradient-purple flex items-center justify-center text-white shadow-sm">
                 <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
              <span className="text-xl font-black italic tracking-tighter text-primary">Amantes.com</span>
            </div>

            <div className="flex items-center space-x-4 ml-auto">
              <div className="flex items-center space-x-2 bg-gray-50/80 px-3 py-1.5 rounded-full border border-gray-100 shadow-sm animate-fade-in">
                 <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest hidden xs:inline">Cotação CRISEX:</span>
                 <div className="flex items-center space-x-1">
                    <span className="text-[10px] font-black text-green-500 tracking-tighter">$0.042</span>
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
                 </div>
              </div>

              <button 
                onClick={() => { setMode(AppMode.PROFILE); setShowCreate(false); }}
                className={`relative p-0.5 rounded-full transition-all duration-300 active:scale-90 ${mode === AppMode.PROFILE ? 'ring-2 ring-primary ring-offset-2' : 'ring-1 ring-gray-200'}`}
              >
                <img src="https://i.pravatar.cc/150?u=maria" className="w-9 h-9 rounded-full object-cover border-2 border-white" alt="Meu Perfil" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </button>
            </div>
          </header>
        )}

        <main className="flex-1 overflow-hidden relative bg-[#F0F2F5]">
            {showCreate ? (
              <ImageGenView 
                onImageGenerated={() => {}} 
                onPostCreated={handlePostCreated} 
              />
            ) : (
              <>
                {mode === AppMode.FEED && <PhotoFeedView balance={crisexBalance} setBalance={setCrisexBalance} onNavigate={setMode} />}
                {mode === AppMode.REELS && <ReelsView balance={crisexBalance} setBalance={setCrisexBalance} />}
                {mode === AppMode.LIVE && <LiveView balance={crisexBalance} setBalance={setCrisexBalance} />}
                {mode === AppMode.CHAT && <ChatView />}
                {mode === AppMode.SHOP && <ShopView balance={crisexBalance} setBalance={setCrisexBalance} />}
                {mode === AppMode.PROFILE && (
                  <ProfileView 
                    balance={crisexBalance}
                    setBalance={setCrisexBalance}
                    userImages={userImages} 
                    userPosts={userPosts}
                    onPlusClick={() => setShowCreate(true)}
                  />
                )}
              </>
            )}
        </main>

        <nav className="h-[75px] bg-white border-t border-gray-100 flex items-center justify-around px-2 z-50 shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] pb-4">
          <NavItem target={AppMode.FEED} label="Feed" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
          <NavItem target={AppMode.REELS} label="Reels" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
          <NavItem target={AppMode.LIVE} label="Lives" icon={<div className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${mode === AppMode.LIVE ? 'gradient-purple shadow-lg shadow-primary/30' : 'bg-gray-100'}`}><svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${mode === AppMode.LIVE ? 'text-white' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 010-8.808M15.889 16.404a5.5 5.5 0 000-8.808M11.011 12.404a1 1 0 112 0 1 1 0 01-2 0zM5.283 19.232a9.5 9.5 0 010-14.464M18.717 19.232a9.5 9.5 0 000-14.464" /></svg></div>} />
          <NavItem target={AppMode.CHAT} label="Chat" badgeCount={2} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>} />
          <NavItem target={AppMode.SHOP} label="Shop" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>} />
        </nav>
      </div>
    </ApiKeyWrapper>
  );
}

export default App;
