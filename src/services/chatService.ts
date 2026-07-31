import { analyzeEmotions } from './emotionService';

// Mock API response data for demo purposes
const mockResponses: Record<string, any> = {
  default: {
    message: "I understand your concern. Based on what you've shared, I recommend discussing these symptoms with a healthcare provider. Would you like me to explain more about cardiovascular risk factors?",
    emotions: {
      caring: 0.7,
      optimism: 0.6,
      realization: 0.4
    }
  },
  greetings: {
    message: "Hello! I'm here to help with your cardiovascular health questions. How are you feeling today?",
    emotions: {
      caring: 0.8,
      optimism: 0.7,
      curiosity: 0.5
    }
  },
  symptoms: {
    message: "The symptoms you're describing could be related to several conditions. Some common cardiovascular symptoms include chest pain, shortness of breath, and irregular heartbeat. Have you experienced any of these specifically?",
    emotions: {
      caring: 0.6,
      curiosity: 0.7,
      concern: 0.5
    }
  },
  risk: {
    message: "Based on the information you've shared, I can help assess some general risk factors. Key CVD risk factors include age, family history, blood pressure, cholesterol levels, smoking, and physical activity. Would you like to discuss any of these in more detail?",
    emotions: {
      analytical: 0.8,
      caring: 0.6,
      optimism: 0.5
    }
  }
};

export const chatService = {
  // Send a message to the AI and get a response
  sendMessage: async (message: string) => {
    // This would normally be an API call to a backend service
    // For demo purposes, we'll use the mock data and setTimeout to simulate network latency
    
    return new Promise<any>((resolve) => {
      setTimeout(async () => {
        // Analyze the message to determine an appropriate response
        let response;
        
        if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
          response = mockResponses.greetings;
        } else if (message.toLowerCase().includes('symptom') || message.toLowerCase().includes('pain') || message.toLowerCase().includes('feel')) {
          response = mockResponses.symptoms;
        } else if (message.toLowerCase().includes('risk') || message.toLowerCase().includes('chance') || message.toLowerCase().includes('likely')) {
          response = mockResponses.risk;
        } else {
          response = mockResponses.default;
        }
        
        // Add emotion analysis of the user's message
        const userEmotions = await analyzeEmotions(message);
        
        // In a real implementation, we would send the user's message and emotions to the backend
        // and get a tailored response based on the emotional context
        
        resolve(response);
      }, 1000);
    });
  }
};