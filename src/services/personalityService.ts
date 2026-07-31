// In a real application, this would make an API call to update the AI personality
// For demo purposes, we'll simulate it

// Track the current personality
let currentPersonality = "Empathetic";

export const getCurrentPersonality = async () => {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(currentPersonality);
    }, 300);
  });
};

export const updateAIPersonality = async (personality: string) => {
  // In a real application, this would update the personality setting in the backend
  return new Promise((resolve) => {
    setTimeout(() => {
      currentPersonality = personality;
      resolve({ success: true });
    }, 800);
  });
};