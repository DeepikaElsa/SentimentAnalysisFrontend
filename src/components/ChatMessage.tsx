import React from 'react';
import { Heart } from 'lucide-react';

interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    emotions?: Record<string, number>;
  };
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';
  
  // Get the top 3 emotions if they exist
  const topEmotions = message.emotions 
    ? Object.entries(message.emotions)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
    : [];
    
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[80%] ${isBot ? 'bg-white' : 'bg-green-500 text-white'} rounded-lg p-3 shadow-sm`}>
        {isBot && (
          <div className="flex items-center mb-2">
            <Heart className="h-5 w-5 text-green-500 mr-2" />
            <span className="font-semibold text-gray-700">Health Assistant</span>
          </div>
        )}
        
        <p className="text-sm">{message.content}</p>
        
        {isBot && message.emotions && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-1">Detected emotions:</p>
            <div className="flex flex-wrap gap-1">
              {topEmotions.map(([emotion, score]) => (
                <span 
                  key={emotion}
                  className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                >
                  {emotion} ({(score * 100).toFixed(0)}%)
                </span>
              ))}
            </div>
          </div>
        )}
        
        <div className={`text-xs mt-1 ${isBot ? 'text-gray-400' : 'text-green-200'}`}>
          {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;