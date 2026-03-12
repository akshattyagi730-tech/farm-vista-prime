// Placeholder API layer - all functions return mock data
// Replace with real API calls when backend is ready

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getWeather: async () => {
    await delay(500);
    return {
      temperature: 28,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      rainPrediction: 30,
      uvIndex: 6,
      advice: 'Good conditions for irrigation. Consider applying fertilizer in the evening.',
      forecast: [
        { day: 'Mon', temp: 29, condition: 'sunny', icon: '☀️' },
        { day: 'Tue', temp: 27, condition: 'cloudy', icon: '⛅' },
        { day: 'Wed', temp: 25, condition: 'rainy', icon: '🌧️' },
        { day: 'Thu', temp: 26, condition: 'cloudy', icon: '⛅' },
        { day: 'Fri', temp: 30, condition: 'sunny', icon: '☀️' },
      ],
    };
  },

  detectDisease: async (_image: File) => {
    await delay(2000);
    return {
      cropName: 'Tomato',
      diseaseName: 'Early Blight',
      severity: 'Moderate',
      symptoms: ['Dark brown spots on leaves', 'Concentric rings pattern', 'Yellowing around spots'],
      treatment: 'Apply Mancozeb 75% WP @ 2.5g/L water. Spray at 10-day intervals.',
      organicSolution: 'Neem oil spray (5ml/L) + Trichoderma viride application',
      preventionTips: ['Crop rotation every 2-3 years', 'Remove infected plant debris', 'Ensure proper spacing', 'Avoid overhead irrigation'],
    };
  },

  getMandiPrices: async () => {
    await delay(500);
    return [
      { crop: 'Wheat', icon: '🌾', mandi: 'Azadpur, Delhi', price: 2450, min: 2200, max: 2600, trend: 'up' as const },
      { crop: 'Rice', icon: '🍚', mandi: 'Karnal, Haryana', price: 3200, min: 2900, max: 3500, trend: 'up' as const },
      { crop: 'Cotton', icon: '🏵️', mandi: 'Rajkot, Gujarat', price: 6800, min: 6500, max: 7200, trend: 'down' as const },
      { crop: 'Soybean', icon: '🫘', mandi: 'Indore, MP', price: 4500, min: 4200, max: 4800, trend: 'stable' as const },
      { crop: 'Sugarcane', icon: '🎋', mandi: 'Muzaffarnagar, UP', price: 350, min: 300, max: 400, trend: 'up' as const },
      { crop: 'Maize', icon: '🌽', mandi: 'Davangere, Karnataka', price: 2100, min: 1900, max: 2300, trend: 'down' as const },
    ];
  },

  getCropGuide: async () => {
    await delay(500);
    return [
      { name: 'Rice', icon: '🍚', season: 'kharif', duration: '120-150 days', water: 'High' },
      { name: 'Wheat', icon: '🌾', season: 'rabi', duration: '110-130 days', water: 'Medium' },
      { name: 'Cotton', icon: '🏵️', season: 'kharif', duration: '150-180 days', water: 'Medium' },
      { name: 'Sugarcane', icon: '🎋', season: 'annual', duration: '12-18 months', water: 'High' },
      { name: 'Maize', icon: '🌽', season: 'kharif', duration: '90-120 days', water: 'Medium' },
      { name: 'Potato', icon: '🥔', season: 'rabi', duration: '80-120 days', water: 'Medium' },
      { name: 'Tomato', icon: '🍅', season: 'rabi', duration: '60-90 days', water: 'Medium' },
      { name: 'Onion', icon: '🧅', season: 'rabi', duration: '130-150 days', water: 'Low' },
      { name: 'Soybean', icon: '🫘', season: 'kharif', duration: '95-110 days', water: 'Medium' },
      { name: 'Groundnut', icon: '🥜', season: 'kharif', duration: '100-130 days', water: 'Low' },
      { name: 'Mustard', icon: '🌻', season: 'rabi', duration: '110-140 days', water: 'Low' },
      { name: 'Banana', icon: '🍌', season: 'annual', duration: '11-14 months', water: 'High' },
    ];
  },

  getRecommendations: async (_data: { location: string; farmSize: string; soilType: string; season: string }) => {
    await delay(1000);
    return [
      { crop: 'Wheat', reason: 'Best suited for your clay soil and rabi season. High market demand.', profitability: 'High', risk: 'Low' },
      { crop: 'Mustard', reason: 'Excellent for crop rotation. Low water requirement matches your region.', profitability: 'Medium', risk: 'Low' },
      { crop: 'Potato', reason: 'Good returns in 80-120 days. Suitable for your farm size.', profitability: 'High', risk: 'Medium' },
    ];
  },

  sendAIMessage: async (message: string) => {
    await delay(1500);
    const responses: Record<string, string> = {
      default: "I can help you with crop management, disease identification, weather advice, and market prices. What would you like to know?",
    };
    if (message.toLowerCase().includes('weather')) return { reply: "Based on current conditions, expect partly cloudy skies with 28°C temperature. Good for field work today!" };
    if (message.toLowerCase().includes('price') || message.toLowerCase().includes('mandi')) return { reply: "Current wheat prices are ₹2,450/quintal at Azadpur Mandi. Prices have been trending upward this week." };
    if (message.toLowerCase().includes('disease') || message.toLowerCase().includes('pest')) return { reply: "Upload a photo of the affected crop for accurate diagnosis. Common issues this season include early blight in tomatoes and aphid attacks on mustard." };
    return { reply: responses.default };
  },

  getCalendarTasks: async () => {
    await delay(500);
    return {
      upcoming: [
        { id: 1, task: 'Apply urea fertilizer to wheat field', date: '2026-03-15', crop: 'Wheat' },
        { id: 2, task: 'Irrigate cotton field', date: '2026-03-16', crop: 'Cotton' },
        { id: 3, task: 'Pest spray on tomato plants', date: '2026-03-18', crop: 'Tomato' },
      ],
      overdue: [
        { id: 4, task: 'Soil testing for field B', date: '2026-03-10', crop: 'General' },
      ],
      completed: [
        { id: 5, task: 'Harvested mustard crop', date: '2026-03-08', crop: 'Mustard' },
        { id: 6, task: 'Applied organic compost', date: '2026-03-05', crop: 'Wheat' },
      ],
    };
  },
};
