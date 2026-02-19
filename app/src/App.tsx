import { } from 'react';
import { Navigation } from '@/components/Navigation';
import { PageOverlay } from '@/components/PageOverlay';
import { Hero } from '@/sections/Hero';
import { Problem } from '@/sections/Problem';
import { Solutions } from '@/sections/Solutions';
import { Services } from '@/sections/Services';
import { Insights } from '@/sections/Insights';
import { Skills } from '@/sections/Skills';
import { About } from '@/sections/About';
import { CTA } from '@/sections/CTA';
import { Footer } from '@/sections/Footer';
import { usePageLoad } from '@/hooks/usePageLoad';

function App() {
  const { showOverlay } = usePageLoad(500);

  return (
    <div className="min-h-screen bg-white">
      {/* Page Load Overlay */}
      <PageOverlay isVisible={showOverlay} />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <Problem />
        <Solutions />
        <Services />
        <Insights />
        <Skills />
        <About />
        <CTA />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
