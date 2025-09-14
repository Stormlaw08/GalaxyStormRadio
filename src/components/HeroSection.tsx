import React from 'react';
import QuickActions from './QuickActions';

interface HeroSectionProps {
  onNavigate?: (tab: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate = () => {} }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/68c622fff0afd63ae6e0a938_1757815593500_1e7688d9.webp')`
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/80 via-purple-800/60 to-pink-900/80" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <img 
            src="https://d64gsuwffb70l.cloudfront.net/68c62067f0afd63ae6e06431_1757815452569_ce890730.PNG" 
            alt="GalaxyStorm Radio" 
            className="w-80 h-auto mx-auto mb-6 drop-shadow-2xl"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Welcome to the Galaxy
        </h1>
        
        <p className="text-xl md:text-2xl text-purple-200 mb-8 leading-relaxed">
          Experience the cosmic sounds of GalaxyStorm Radio. 
          <br />
          Your journey through the musical universe starts here.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-full hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg">
            🎵 Listen Live
          </button>
          
          <button className="px-8 py-4 border-2 border-purple-400 text-purple-200 font-bold rounded-full hover:bg-purple-400/20 hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95">
            📱 Get the App
          </button>
        </div>
        
        <div className="mt-12 flex items-center justify-center space-x-8">
          <div className="text-center">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse mx-auto mb-2"></div>
            <span className="text-green-400 font-medium text-sm">LIVE NOW</span>
          </div>
          
          <div className="text-center">
            <div className="text-2xl mb-2">🌍</div>
            <span className="text-purple-200 text-sm">Worldwide</span>
          </div>
          
          <div className="text-center">
            <div className="text-2xl mb-2">🎧</div>
            <span className="text-purple-200 text-sm">24/7</span>
          </div>
        </div>
      </div>
      
      {/* Floating particles animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      {/* Quick Actions */}
      <div className="absolute bottom-20 left-0 right-0 z-10">
        <QuickActions onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default HeroSection;