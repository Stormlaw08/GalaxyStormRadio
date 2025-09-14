import React from 'react';

const SocialLinks: React.FC = () => {
  const socialLinks = [
    { 
      name: 'Website', 
      url: 'https://galaxystorm.com', 
      icon: '🌐',
      color: 'from-blue-500 to-purple-500'
    },
    { 
      name: 'Email', 
      url: 'mailto:storm@galaxystorm.com', 
      icon: '📧',
      color: 'from-pink-500 to-purple-500'
    },
    { 
      name: 'Listen Live', 
      url: '#player', 
      icon: '🎵',
      color: 'from-green-500 to-blue-500'
    }
  ];

  const handleLinkClick = (url: string) => {
    if (url.startsWith('#')) {
      // Handle internal navigation
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      {socialLinks.map((link) => (
        <button
          key={link.name}
          onClick={() => handleLinkClick(link.url)}
          className={`flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${link.color} text-white rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}
        >
          <span className="text-lg">{link.icon}</span>
          <span className="font-medium">{link.name}</span>
        </button>
      ))}
    </div>
  );
};

export default SocialLinks;