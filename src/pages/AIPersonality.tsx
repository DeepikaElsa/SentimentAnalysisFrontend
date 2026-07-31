import React, { useState } from 'react';
import PersonalitySelector from '../components/PersonalitySelector';
import { updateAIPersonality } from '../services/personalityService';

const personalities = [
  {
    name: "Empathetic",
    description: "Provides supportive and understanding responses."
  },
  {
    name: "Analytical",
    description: "Offers detailed and data-driven insights."
  },
  {
    name: "Friendly",
    description: "Engages in a warm and approachable manner."
  }
];

const AIPersonality: React.FC = () => {
  const [selectedPersonality, setSelectedPersonality] = useState("Empathetic");
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  
  const handlePersonalityChange = (name: string) => {
    setSelectedPersonality(name);
  };
  
  const handleUpdatePersonality = async () => {
    setIsUpdating(true);
    try {
      await updateAIPersonality(selectedPersonality);
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (error) {
      console.error('Error updating personality:', error);
    } finally {
      setIsUpdating(false);
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-lg shadow-sm mb-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-2">AI Personality</h1>
        <p className="text-gray-600 mb-4">
          Customize how the AI assistant responds to your messages and questions.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg shadow-sm">
            <PersonalitySelector 
              personalities={personalities}
              activePersonality={selectedPersonality}
              onSelect={handlePersonalityChange}
            />
          </div>
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleUpdatePersonality}
              disabled={isUpdating}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isUpdating ? 'Updating...' : 'Update Personality'}
            </button>
          </div>
          
          {updateSuccess && (
            <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-md">
              AI personality updated successfully!
            </div>
          )}
        </div>
        
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-5 rounded-lg shadow-sm">
          <h3 className="text-gray-700 font-semibold mb-3">Personality Preview</h3>
          
          <div className="p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-md mb-4">
            <p className="text-sm italic text-gray-600">
              {selectedPersonality === "Empathetic" ? 
                "I understand your concern about heart health. It can be worrying to experience these symptoms, and I'm here to help you understand what might be happening." :
              selectedPersonality === "Analytical" ? 
                "Based on your symptoms, there are several possible causes to consider. Let's analyze each one systematically and consider the statistical likelihood of cardiovascular involvement." :
                "Hey there! I'd be happy to chat about those symptoms you've been having. Let's figure this out together in a way that's easy to understand!"
              }
            </p>
          </div>
          
          <h4 className="text-sm font-medium text-gray-700 mb-2">Characteristics</h4>
          <ul className="space-y-2">
            {selectedPersonality === "Empathetic" && (
              <>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>
                  Focuses on emotional support
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>
                  Validates feelings and concerns
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>
                  Provides reassurance
                </li>
              </>
            )}
            
            {selectedPersonality === "Analytical" && (
              <>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                  Evidence-based approach
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                  Statistical context for risks
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                  Thorough medical explanations
                </li>
              </>
            )}
            
            {selectedPersonality === "Friendly" && (
              <>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                  Conversational and approachable
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                  Uses simple, clear language
                </li>
                <li className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                  Encouraging and positive
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AIPersonality;