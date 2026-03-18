import HeroSection from '@/components/HeroSection';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import DataSources from '@/components/DataSources';
import ConnectivityViz from '@/components/ConnectivityViz';
import VisionSection from '@/components/VisionSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <KnowledgeGraph />
      <DataSources />
      <ConnectivityViz />
      <VisionSection />
      <ContactSection />
    </>
  );
}
