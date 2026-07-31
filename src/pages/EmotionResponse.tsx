import React, { useState } from 'react';
import EmotionChart from '../components/EmotionChart';
import { analyzeEmotions } from '../services/emotionService';

const EmotionResponse: React.FC = () => {
  const [text, setText] = useState('');
  const [emotions, setEmotions] = useState<Record<string, number> | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const result = await analyzeEmotions(text);
      setEmotions(result);
    } catch (error) {
      console.error('Error analyzing emotions:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-lg shadow-sm mb-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Emotion Response Analysis</h1>
        <p className="text-gray-600 mb-4">
          Analyze text to identify the emotions expressed. This helps our AI better understand your feelings.
        </p>
        
        <div className="mb-4">
          <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-1">
            Enter text to analyze
          </label>
          <textarea
            id="text"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            placeholder="Example: I've been feeling chest pain lately and I'm worried about my heart health."
          ></textarea>
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !text.trim()}
          className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Emotions'}
        </button>
      </div>
      
      {emotions && (
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Analysis Results</h2>
          <EmotionChart emotions={emotions} />
          
          <div className="mt-6 pt-4 border-t border-pink-200">
            <h3 className="font-medium text-gray-700 mb-2">Interpretation</h3>
            <p className="text-gray-600 text-sm">
              {Object.entries(emotions)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 2)
                .map(([emotion, value]) => emotion)
                .join(' and ')} are the primary emotions detected in your text. 
              This helps our AI assistant tailor responses to better support your emotional state.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmotionResponse;