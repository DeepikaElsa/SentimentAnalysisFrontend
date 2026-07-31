import React from 'react';

interface Personality {
  name: string;
  description: string;
}

interface PersonalitySelectorProps {
  personalities: Personality[];
  activePersonality: string;
  onSelect: (name: string) => void;
}

const PersonalitySelector: React.FC<PersonalitySelectorProps> = ({ 
  personalities, 
  activePersonality,
  onSelect 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-medium text-gray-800">AI Personality</h2>
        <p className="text-sm text-gray-500">Select how the AI should respond to you</p>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-1 gap-3">
          {personalities.map((personality) => (
            <button
              key={personality.name}
              onClick={() => onSelect(personality.name)}
              className={`p-3 border rounded-lg text-left transition-all ${
                activePersonality === personality.name 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <div 
                  className={`w-4 h-4 rounded-full border-2 mr-3 ${
                    activePersonality === personality.name 
                      ? 'border-green-500 bg-green-500' 
                      : 'border-gray-300'
                  }`}
                ></div>
                <div>
                  <h3 className="font-medium text-gray-800">{personality.name}</h3>
                  <p className="text-sm text-gray-500">{personality.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PersonalitySelector;