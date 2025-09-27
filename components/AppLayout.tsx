import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import TrackingSection from './TrackingSection';
import QuoteSection from './QuoteSection';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TrackingSection />
        <QuoteSection />
      </main>
      <Footer />
    </div>
  );
};

export { AppLayout };
export default AppLayout;