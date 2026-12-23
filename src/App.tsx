import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import MainLinkCard from "./components/MainLinkCard";
import SocialLinks from "./components/SocialLinks";

function App() {
  return (
    <div className="min-h-screen flex justify-center bg-vst-green">
      <div className="relative isolate overflow-hidden w-full max-w-xl sm:mt-[5vh] sm:rounded-t-[32px] px-6 sm:px-10 py-6 bg-gradient-to-b sm:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_24px_80px_rgb(0_0_0/0.16)] from-vst-green-top to-vst-green-bottom flex flex-col">
        <div className="drift absolute inset-0 -z-10" aria-hidden="true" />
        <Header />
        <main className="my-auto pb-10">
          <ProfileSection />
          <MainLinkCard />
          <SocialLinks />
          <p className="text-center text-sm font-medium text-white min-[360px]:text-[15px]">
            Join our WhatsApp Channel:{" "}
            <a
              href="https://whatsapp.com/channel/0029VbAsYj46RGJIRJp6Mn1J"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3 underline underline-offset-4"
            >
              Click here
            </a>
          </p>
        </main>
      </div>
    </div>
  );
}

export default App;
