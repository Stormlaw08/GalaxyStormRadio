import React, { useState } from 'react';

const RadioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 rounded-2xl p-6 shadow-2xl border border-purple-500/30">
      <div className="text-center mb-6">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68c62067f0afd63ae6e06431_1757815452569_ce890730.PNG" 
          alt="GalaxyStorm Radio" 
          className="w-48 h-auto mx-auto mb-4"
        />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Now Playing
        </h2>
        <p className="text-purple-200 mt-2">Live Stream</p>
      </div>
      
      <div className="relative">
        <iframe 
          width="100%" 
          height="330" 
          src="https://s11.citrus3.com:2020/AudioPlayer/galaxystormradio?mount=&" 
          style={{ border: 0, borderRadius: '12px' }}
          className="shadow-lg"
        />
      </div>
      
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center space-x-4">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 font-medium">LIVE</span>
        </div>
      </div>
    </div>
  );
};

export default RadioPlayer;