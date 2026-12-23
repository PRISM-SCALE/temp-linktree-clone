import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import MainLinkCard from "./components/MainLinkCard";
import SocialLinks from "./components/SocialLinks";

function App() {
  return (
    <div className="min-h-screen flex justify-center bg-vst-green">
      <div className="w-full max-w-xl sm:mt-[5vh] sm:rounded-t-3xl px-4 py-6 bg-gradient-to-b from-vst-green-top to-vst-green-bottom flex flex-col">
        <Header />
        <ProfileSection />
        <MainLinkCard />
        <SocialLinks />
        {/* Footer pinned to bottom */}
        <div className="mt-auto pt-2 pb-6 text-center text-sm font-medium text-white/90">
          Join our WhatsApp Channel:{" "}
          <a
            href="https://whatsapp.com/channel/0029VbAsYj46RGJIRJp6Mn1J"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors ml-1"
          >
            Click here
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
