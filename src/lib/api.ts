// Placeholder API layer - all functions return mock data
// Replace with real API calls when backend is ready

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getWeather: async () => {
    return new Promise<any>((resolve) => {
      let lat = 28.6139; // Default to Delhi
      let lon = 77.2090;

      const fetchWeather = async (latitude: number, longitude: number) => {
        try {
          const res = await fetch(`http://localhost:5001/api/weather?lat=${latitude}&lon=${longitude}`);
          if (!res.ok) throw new Error('Failed to fetch real weather');
          const data = await res.json();
          resolve(data);
        } catch (error) {
          console.error("Weather error:", error);
          resolve(null); // Prevent crash if weather goes down
        }
      };

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => fetchWeather(position.coords.latitude, position.coords.longitude),
          () => fetchWeather(lat, lon), // fallback if user blocks location
          { timeout: 5000 } // Don't hang forever
        );
      } else {
        fetchWeather(lat, lon);
      }
    });
  },

  detectDisease: async (image: File) => {
    const formData = new FormData();
    formData.append('image', image);

    try {
      const response = await fetch('http://localhost:5001/api/disease/detect', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze image from backend');
      }

      return await response.json();
    } catch (error) {
      console.error('Error detecting disease:', error);
      throw error;
    }
  },

  getMandiPrices: async () => {
    let lat = '28.6139'; // Default to Delhi
    let lon = '77.2090';
    try {
      if ("geolocation" in navigator) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 4000 });
        });
        lat = position.coords.latitude.toString();
        lon = position.coords.longitude.toString();
      }
    } catch(e) {
      console.log('Location denied or timeout. Using default.');
    }

    try {
      const response = await fetch(`http://localhost:5001/api/market?lat=${lat}&lon=${lon}`);
      if (!response.ok) throw new Error('Failed to fetch market prices');
      return await response.json();
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  getCropGuide: async () => {
    try {
      const response = await fetch('http://localhost:5001/api/crops');
      if (!response.ok) throw new Error('Failed to fetch crops');
      return await response.json();
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  getRecommendations: async (data: { location: string; farmSize: string; soilType: string; season: string; lat?: string; lon?: string }) => {
    try {
      const response = await fetch('http://localhost:5001/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to get recommendations');
      return await response.json();
    } catch (e) {
      console.error('Recommendation API error', e);
      throw e;
    }
  },

  sendAIMessage: async (message: string) => {
    try {
      const response = await fetch('http://localhost:5001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error('Failed to communicate with AI Assistant');
      }

      const data = await response.json();
      return { reply: data.response };
    } catch (error) {
      console.error('AI Assistant chat error:', error);
      return { reply: 'Sorry, I am having trouble connecting to my brain right now. Please ensure the backend server is running.' };
    }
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

  getSchemes: async () => {
    try {
      const response = await fetch('http://localhost:5001/api/schemes');
      if (!response.ok) throw new Error('Failed to fetch schemes');
      return await response.json();
    } catch (e) {
      console.error(e);
      return [];
    }
  },
};
