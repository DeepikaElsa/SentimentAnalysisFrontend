// In a real application, this would make an API call to a backend service that uses BERT with GoEmotions
// For demo purposes, we'll simulate the emotion analysis with mock data

// List of emotions from GoEmotions dataset
const emotions = [
  "admiration", "amusement", "anger", "annoyance", "approval", "caring",
  "confusion", "curiosity", "desire", "disappointment", "disapproval",
  "disgust", "embarrassment", "excitement", "fear", "gratitude",
  "grief", "joy", "love", "nervousness", "optimism", "pride",
  "realization", "relief", "remorse", "sadness", "surprise"
];

// Simple word-emotion mapping for demo
const emotionKeywords: Record<string, string[]> = {
  "admiration": ["amazing", "awesome", "impressive", "excellent"],
  "amusement": ["funny", "hilarious", "laugh", "joke"],
  "anger": ["angry", "furious", "mad", "hate"],
  "caring": ["worried", "concern", "care", "help"],
  "confusion": ["confused", "unclear", "uncertain", "puzzled"],
  "curiosity": ["curious", "wonder", "interested", "question"],
  "fear": ["afraid", "scared", "frightened", "terrified"],
  "gratitude": ["thank", "grateful", "appreciate", "thanks"],
  "joy": ["happy", "glad", "joy", "delighted"],
  "love": ["love", "adore", "fondness", "affection"],
  "nervousness": ["nervous", "anxious", "worried", "stressed"],
  "optimism": ["hopeful", "optimistic", "positive", "better"],
  "sadness": ["sad", "unhappy", "depressed", "miserable"],
  "surprise": ["surprised", "shocked", "astonished", "unexpected"]
};

// Function to analyze emotions in a text
export const analyzeEmotions = async (text: string): Promise<Record<string, number>> => {
  // In a real application, this would call a backend API with the BERT model
  // For demo purposes, we'll simulate it by scanning for keywords
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      const result: Record<string, number> = {};
      
      // Initialize with some baseline values
      result["neutral"] = 0.3;
      
      // Add random small values for some emotions
      for (let i = 0; i < 3; i++) {
        const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
        result[randomEmotion] = Math.random() * 0.2;
      }
      
      // Check for keywords
      Object.entries(emotionKeywords).forEach(([emotion, keywords]) => {
        keywords.forEach(keyword => {
          if (lowerText.includes(keyword)) {
            // If keyword is found, increase the emotion score
            result[emotion] = (result[emotion] || 0) + 0.3 + Math.random() * 0.2;
          }
        });
      });
      
      // Normalize values to sum to 1
      const total = Object.values(result).reduce((sum, value) => sum + value, 0);
      Object.keys(result).forEach(key => {
        result[key] = result[key] / total;
      });
      
      resolve(result);
    }, 500);
  });
};