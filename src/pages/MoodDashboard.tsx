import React, { useState, useEffect } from 'react';
import MoodGraph from '../components/MoodGraph';
import { getMoodHistory } from '../services/moodService';

interface MoodEntry {
  date: Date;
  score: number;
  primaryEmotion: string;
  notes: string;
}

const MoodDashboard: React.FC = () => {
  const [weeklyMood, setWeeklyMood] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);
  
  useEffect(() => {
    const fetchMoodData = async () => {
      try {
        const data = await getMoodHistory();
        setWeeklyMood(data);
      } catch (error) {
        console.error('Error fetching mood data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchMoodData();
  }, []);
  
  const handleEntrySelect = (entry: MoodEntry) => {
    setSelectedEntry(entry);
  };
  
  const graphData = weeklyMood.map(entry => ({
    day: new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' }),
    score: entry.score,
    primaryEmotion: entry.primaryEmotion
  }));
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-lg shadow-sm mb-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Mood Dashboard</h1>
        <p className="text-gray-600">
          Track your emotional trends over time to better understand your health patterns.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg shadow-sm">
            <MoodGraph moodData={graphData} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-5 rounded-lg shadow-sm">
          <h3 className="text-gray-700 font-semibold mb-4">Mood Insights</h3>
          
          {weeklyMood.length > 0 ? (
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Your average mood this week: <span className="font-medium">
                  {(weeklyMood.reduce((sum, entry) => sum + entry.score, 0) / weeklyMood.length).toFixed(1)}/10
                </span>
              </p>
              
              <p className="text-sm text-gray-600 mb-4">
                Most common emotion: <span className="font-medium">
                  {Object.entries(
                    weeklyMood.reduce((count, entry) => {
                      count[entry.primaryEmotion] = (count[entry.primaryEmotion] || 0) + 1;
                      return count;
                    }, {} as Record<string, number>)
                  ).sort((a, b) => b[1] - a[1])[0][0]}
                </span>
              </p>
              
              <div className="border-t border-pink-200 pt-4 mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Entries</h4>
                <ul className="space-y-2">
                  {weeklyMood.slice(0, 3).map((entry, index) => (
                    <li key={index}>
                      <button 
                        onClick={() => handleEntrySelect(entry)}
                        className="w-full text-left p-2 hover:bg-pink-50 rounded transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500">
                            {new Date(entry.date).toLocaleDateString()}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            entry.score > 7 ? 'bg-green-100 text-green-800' :
                            entry.score > 4 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {entry.score}/10
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 truncate mt-1">{entry.primaryEmotion}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No mood data available yet. Continue chatting with the assistant to track your mood.</p>
          )}
        </div>
      </div>
      
      {selectedEntry && (
        <div className="mt-6 bg-gradient-to-r from-pink-100 to-purple-100 p-5 rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-700 font-semibold">Entry Details</h3>
            <button 
              onClick={() => setSelectedEntry(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Date</p>
              <p className="font-medium">{new Date(selectedEntry.date).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Mood Score</p>
              <p className="font-medium">{selectedEntry.score}/10</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Primary Emotion</p>
              <p className="font-medium">{selectedEntry.primaryEmotion}</p>
            </div>
          </div>
          
          {selectedEntry.notes && (
            <div className="mt-4 pt-4 border-t border-pink-200">
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="text-sm">{selectedEntry.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MoodDashboard;