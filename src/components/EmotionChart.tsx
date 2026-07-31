import React from 'react';

interface EmotionChartProps {
  emotions: Record<string, number>;
}

const EmotionChart: React.FC<EmotionChartProps> = ({ emotions }) => {
  // Sort emotions by value (highest first)
  const sortedEmotions = Object.entries(emotions)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8); // Show top 8 emotions
  
  // Color mapping for emotions
  const getEmotionColor = (emotion: string): string => {
    const colorMap: Record<string, string> = {
      joy: 'bg-yellow-400',
      sadness: 'bg-blue-400',
      anger: 'bg-red-500',
      fear: 'bg-purple-500',
      love: 'bg-pink-400',
      surprise: 'bg-orange-400',
      optimism: 'bg-green-400',
      admiration: 'bg-indigo-400',
      gratitude: 'bg-teal-400',
      approval: 'bg-emerald-400',
      caring: 'bg-sky-400',
      excitement: 'bg-amber-400',
      amusement: 'bg-lime-400',
      curiosity: 'bg-cyan-400',
    };
    
    return colorMap[emotion.toLowerCase()] || 'bg-gray-400';
  };
  
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Emotion Analysis</h3>
      
      <div className="space-y-3">
        {sortedEmotions.map(([emotion, value]) => (
          <div key={emotion} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="capitalize">{emotion}</span>
              <span>{(value * 100).toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`${getEmotionColor(emotion)} h-2 rounded-full transition-all duration-500 ease-out`}
                style={{ width: `${value * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmotionChart;