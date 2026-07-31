import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from '../components/ChatMessage';
import ChatInput from '../components/ChatInput';
import { chatService } from '../services/chatService';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([
    {
      id: '1',
      content: 'Hello! I am your CVD Prediction Assistant. I can help assess your cardiovascular disease risk and provide health information. How are you feeling today?',
      sender: 'bot',
      timestamp: new Date(),
      emotions: {
        caring: 0.8,
        optimism: 0.6,
        curiosity: 0.5
      }
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
      const response = await chatService.sendMessage(content);
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        content: response.message,
        sender: 'bot',
        timestamp: new Date(),
        emotions: response.emotions
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        sender: 'bot',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.16))] md:h-[calc(100vh-theme(spacing.16))]">
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-t-lg shadow-sm">
        <h1 className="text-xl font-semibold text-gray-800">Health Assistant</h1>
        <p className="text-sm text-gray-500">Talk to our AI to assess CVD risks and get health advice</p>
      </div>
      
      <div className="flex-1 bg-gradient-to-br from-pink-50 to-purple-50 p-4 overflow-y-auto">
        {messages.map(message => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-3 shadow-sm">
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100">
        <ChatInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};

export default ChatInterface;