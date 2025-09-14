import React from 'react';
import SocialLinks from './SocialLinks';

const AboutSection: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 rounded-2xl p-8 shadow-2xl border border-purple-500/30">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-8 text-center">
          About GalaxyStorm Radio
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/68c622fff0afd63ae6e0a938_1757815600818_cb47f277.webp" 
              alt="Cosmic waves" 
              className="rounded-xl shadow-lg"
            />
          </div>
          
          <div className="space-y-6">
            <p className="text-purple-200 text-lg leading-relaxed">
              GalaxyStorm Radio is your gateway to the cosmic soundscape. We broadcast 24/7 from the depths of space, bringing you the most stellar music selection in the galaxy.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🚀</span>
                <span className="text-white font-medium">Launched into the digital cosmos</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🌟</span>
                <span className="text-white font-medium">Stellar music curation</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🎵</span>
                <span className="text-white font-medium">24/7 live streaming</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🌍</span>
                <span className="text-white font-medium">Broadcasting worldwide</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Connect with the Galaxy</h3>
          <SocialLinks />
          
          <div className="mt-8 pt-6 border-t border-purple-500/30">
            <div className="flex justify-center space-x-6 text-xs text-purple-300">
              <a 
                href="https://galaxystorm.com/terms-of-service/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-pink-300 transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a 
                href="https://galaxystorm.com/terms-of-service/" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-300 transition-colors duration-200"
              >
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;