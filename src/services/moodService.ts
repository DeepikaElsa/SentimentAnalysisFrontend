// In a real application, this would interact with a MongoDB database
// For demo purposes, we'll use mock data

// Mock mood history data
const mockMoodHistory = [
  {
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    score: 6,
    primaryEmotion: "Neutral",
    notes: "Feeling okay today. Some mild chest discomfort but not persistent."
  },
  {
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    score: 4,
    primaryEmotion: "Anxiety",
    notes: "Worried about my health. Had some shortness of breath when climbing stairs."
  },
  {
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    score: 5,
    primaryEmotion: "Concern",
    notes: "Visited doctor today. Waiting for test results."
  },
  {
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    score: 7,
    primaryEmotion: "Relief",
    notes: "Test results came back mostly normal. Doctor recommended more exercise."
  },
  {
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    score: 7,
    primaryEmotion: "Optimism",
    notes: "Started a new walking routine. Feeling better."
  },
  {
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    score: 8,
    primaryEmotion: "Joy",
    notes: "Had a good day with family. No health issues today."
  },
  {
    date: new Date(), // today
    score: 7,
    primaryEmotion: "Hopeful",
    notes: "Continuing to make positive lifestyle changes. Feeling more in control of my health."
  }
];

export const getMoodHistory = async () => {
  // In a real application, this would fetch data from MongoDB
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMoodHistory);
    }, 800);
  });
};

export const addMoodEntry = async (entry: any) => {
  // In a real application, this would add a new entry to MongoDB
  return new Promise((resolve) => {
    setTimeout(() => {
      mockMoodHistory.push(entry);
      resolve({ success: true });
    }, 500);
  });
};