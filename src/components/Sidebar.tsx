import React from 'react';
import { Heart, MessageSquare, BarChart3, UserCircle } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: 'chat', name: 'Conversations', icon: <MessageSquare size={20} /> },
    { id: 'emotion', name: 'Emotion Response', icon: <Heart size={20} /> },
    { id: 'mood', name: 'Mood Dashboard', icon: <BarChart3 size={20} /> },
    { id: 'personality', name: 'AI Personality', icon: <UserCircle size={20} /> },
  ];

  return (
    <div id="sidebar" className="hidden md:flex md:flex-col md:w-64 bg-orange-50 border-r border-orange-100">
      <div className="p-4 border-b border-orange-100">
        <div className="flex items-center">
          <Heart className="h-8 w-8 text-pink-500 mr-2" />
          <h1 className="text-xl font-bold text-gray-800">Mistral CVD</h1>
        </div>
        <p className="text-sm text-gray-500 mt-1">Powered by Mistral AI</p>
      </div>
      
      <nav className="flex-1 py-4">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActivePage(item.id)}
                className={`flex items-center w-full px-4 py-3 text-left transition-colors ${
                  activePage === item.id
                    ? 'bg-orange-100 text-orange-600'
                    : 'text-gray-600 hover:bg-orange-100'
                }`}
              >
                <span className={`mr-3 ${activePage === item.id ? 'text-orange-500' : 'text-gray-400'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-orange-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500">
              <span className="font-semibold">IN</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">Location</p>
              <p className="text-xs text-gray-500">India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;