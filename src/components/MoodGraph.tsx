import React from 'react';

interface MoodDataPoint {
  day: string;
  score: number;
  primaryEmotion: string;
}

interface MoodGraphProps {
  moodData: MoodDataPoint[];
}

const MoodGraph: React.FC<MoodGraphProps> = ({ moodData }) => {
  // Get the max score for scaling
  const maxScore = Math.max(...moodData.map(d => d.score), 10);
  
  // Emotion to color mapping
  const getEmotionColor = (emotion: string): string => {
    const colorMap: Record<string, string> = {
      joy: 'bg-yellow-400',
      sadness: 'bg-blue-400',
      anger: 'bg-red-500',
      fear: 'bg-purple-500',
      love: 'bg-pink-400',
      surprise: 'bg-orange-400',
      optimism: 'bg-green-400',
      default: 'bg-gray-400'
    };
    
    return colorMap[emotion.toLowerCase()] || colorMap.default;
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm">
      <h3 className="text-gray-700 font-semibold mb-4">Weekly Mood Trends</h3>
      
      <div className="relative h-48">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between text-xs text-gray-500">
          <span>High</span>
          <span>Med</span>
          <span>Low</span>
        </div>
        
        {/* Graph */}
        <div className="absolute left-10 right-0 top-0 bottom-0 flex items-end">
          {moodData.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className={`w-6 ${getEmotionColor(day.primaryEmotion)} rounded-t transition-all duration-500 ease-out`}
                style={{ height: `${(day.score / maxScore) * 100}%` }}
              ></div>
              <span className="text-xs mt-2 text-gray-500">{day.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodGraph;