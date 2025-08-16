import React from 'react';
import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import MainLinkCard from './components/MainLinkCard';
import SocialLinks from './components/SocialLinks';

function App() {
  return (
    <div className="min-h-screen flex items-end justify-center relative overflow-x-hidden bg-vst-green">
      <div className="max-w-xl h-screen sm:h-[95vh] sm:rounded-t-3xl px-4 py-6 relative z-10 bg-gradient-to-b from-vst-green-top to-vst-green-bottom">
        <Header />
        <ProfileSection />
        <MainLinkCard />
        <SocialLinks />
      </div>
    </div>
  );
}

export default App;