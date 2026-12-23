import Header from "./components/Header";
import MainLinkCard from "./components/MainLinkCard";
import SocialLinks from "./components/SocialLinks";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <div className="relative isolate flex min-h-screen min-h-svh items-center justify-center overflow-hidden px-4 py-6 text-white">
      <div className="backdrop" aria-hidden="true" />
      <img
        src="/vst-wheel.webp"
        alt=""
        width={600}
        height={584}
        className="wheel"
      />
      <main className="glass-panel flex w-full max-w-md flex-col gap-4 p-3 min-[360px]:p-5">
        <Header />
        <p className="text-pretty text-sm leading-normal min-[400px]:text-[15px] min-[400px]:leading-relaxed text-[#E3F3DF]">
          Welcome to VST Tillers Tractors! Tap the card to explore our site &
          follow our socials below for the latest updates, news & innovations.
        </p>
        <MainLinkCard />
        <WhatsAppButton />
        <SocialLinks />
      </main>
    </div>
  );
}

export default App;
