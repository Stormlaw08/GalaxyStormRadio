import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import RadioPlayer from './RadioPlayer';
import ContactForm from './ContactForm';
import AboutSection from './AboutSection';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HeroSection onNavigate={setActiveTab} />;
      case 'player':
        return (
          <div className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-2xl w-full">
              <RadioPlayer />
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-2xl w-full">
              <ContactForm />
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="min-h-screen flex items-center justify-center py-20">
            <AboutSection />
          </div>
        );
      default:
        return <HeroSection onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
      {/* Background pattern */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #8b5cf6 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, #ec4899 0%, transparent 50%),
                           radial-gradient(circle at 50% 50%, #3b82f6 0%, transparent 50%)`
        }} />
      </div>
      
      {/* Main content */}
      <main className="relative z-10 pb-20">
        {renderContent()}
      </main>
      
      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default AppLayout;