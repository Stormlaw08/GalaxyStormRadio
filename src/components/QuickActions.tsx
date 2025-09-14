import React from 'react';

interface QuickActionsProps {
  onNavigate: (tab: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onNavigate }) => {
  const actions = [
    {
      id: 'listen',
      label: 'Listen Live',
      icon: '🎵',
      description: 'Tune in now',
      tab: 'player',
      gradient: 'from-green-500 to-blue-500'
    },
    {
      id: 'contact',
      label: 'Get in Touch',
      icon: '📧',
      description: 'Send us a message',
      tab: 'contact',
      gradient: 'from-pink-500 to-purple-500'
    },
    {
      id: 'about',
      label: 'Learn More',
      icon: '🌟',
      description: 'About our station',
      tab: 'about',
      gradient: 'from-purple-500 to-blue-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-6 mt-16">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onNavigate(action.tab)}
          className={`bg-gradient-to-br ${action.gradient} p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white group`}
        >
          <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
            {action.icon}
          </div>
          <h3 className="text-xl font-bold mb-2">{action.label}</h3>
          <p className="text-white/80 text-sm">{action.description}</p>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;