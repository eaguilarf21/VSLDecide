import TopographicBg from './components/TopographicBg';
import HeroSection from './components/HeroSection';
import EmotionalSection from './components/EmotionalSection';
import MethodSection from './components/MethodSection';
import MissionsSection from './components/MissionsSection';
import DemoVideoSection from './components/DemoVideoSection';
import CreatorSection from './components/CreatorSection';
import OfferSection from './components/OfferSection';
import FaqSection from './components/FaqSection';
import ClosingFooter from './components/ClosingFooter';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#111A2B] text-[#FAFAFA]">
      <TopographicBg />
      <main className="relative z-10">
        <HeroSection />
        <EmotionalSection />
        <MethodSection />
        <MissionsSection />
        <DemoVideoSection />
        <CreatorSection />
        <OfferSection />
        <FaqSection />
        <ClosingFooter />
      </main>
    </div>
  );
}
