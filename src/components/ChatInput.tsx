import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-white rounded-lg shadow-sm p-2">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message here..."
        className="flex-1 border-0 focus:ring-0 text-gray-800 text-sm p-2"
      />
      <button 
        type="submit"
        className="p-2 rounded-full bg-black text-white hover:bg-gray-800 transition-colors"
      >
        <Send size={18} />
      </button>
    </form>
  );
};

export default ChatInput;