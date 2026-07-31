import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatInterface from './pages/ChatInterface';
import EmotionResponse from './pages/EmotionResponse';
import MoodDashboard from './pages/MoodDashboard';
import AIPersonality from './pages/AIPersonality';

function App() {
  const [activePage, setActivePage] = useState('chat');

  const renderPage = () => {
    switch (activePage) {
      case 'chat':
        return <ChatInterface />;
      case 'emotion':
        return <EmotionResponse />;
      case 'mood':
        return <MoodDashboard />;
      case 'personality':
        return <AIPersonality />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300">
      {/* Sidebar */}
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
        <div className="flex items-center">
          <Heart className="h-6 w-6 text-pink-500 mr-2" />
          <h1 className="text-xl font-semibold text-gray-800">Mistral CVD</h1>
        </div>
        <button 
          onClick={() => document.getElementById('sidebar')?.classList.toggle('hidden')}
          className="p-2 rounded-md text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;