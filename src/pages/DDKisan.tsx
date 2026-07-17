import { useI18n } from "@/lib/i18n";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Youtube, Play, ExternalLink, Calendar, Search, AlertCircle, Loader2, Info } from "lucide-react";

interface VideoData {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  publishedAt: string;
  category: string;
}

const FALLBACK_VIDEOS: VideoData[] = [
  { id: 'zHkL5rWe_U8', title: 'DD Kisan: Modern Farming Techniques (Sample)', channelName: 'DD Kisan', publishedAt: '2023-10-15T00:00:00Z', thumbnail: 'https://img.youtube.com/vi/zHkL5rWe_U8/mqdefault.jpg', category: 'Farming Tips' },
  { id: 'n3X2c4rB7nI', title: 'Govt Schemes for Farmers (PM Kisan)', channelName: 'DD Kisan', publishedAt: '2023-11-01T00:00:00Z', thumbnail: 'https://img.youtube.com/vi/n3X2c4rB7nI/mqdefault.jpg', category: 'Government Schemes' },
  { id: 'rK6pUqP7b_4', title: 'Pashu Poshan - Animal Nutrition Guide', channelName: 'DD Kisan', publishedAt: '2023-12-05T00:00:00Z', thumbnail: 'https://img.youtube.com/vi/rK6pUqP7b_4/mqdefault.jpg', category: 'Animal Husbandry' },
];

const CATEGORIES = ['All', 'Farming Tips', 'Government Schemes', 'Crop Diseases', 'Animal Husbandry'];

export default function DDKisan() {
  const { t, language } = useI18n();
  const isHi = language === 'hi';
  
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // YouTube API Integration
  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      setError(null);
      
      const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
      
      if (!API_KEY) {
        setError('YouTube API key is missing. Showing fallback videos.');
        setVideos(FALLBACK_VIDEOS);
        setLoading(false);
        return;
      }

      // Base query logic
      let query = 'DD Kisan farming OR agriculture India farming tips';
      if (activeCategory === 'Farming Tips') query = 'agriculture India farming tips DD kisan';
      if (activeCategory === 'Government Schemes') query = 'agriculture government schemes India DD kisan';
      if (activeCategory === 'Crop Diseases') query = 'crop disease solution India DD kisan';
      if (activeCategory === 'Animal Husbandry') query = 'animal husbandry DD kisan agriculture';
      
      if (searchQuery.trim()) {
        query = `${searchQuery} agriculture farming DD kisan India`;
      }

      // Check cache first to avoid exhausting API limits
      const cacheKey = `ddkisan_videos_${query}`;
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
         setVideos(JSON.parse(cached));
         setLoading(false);
         return;
      }

      try {
        const res = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=9&q=${encodeURIComponent(query)}&key=${API_KEY}`);
        if (!res.ok) throw new Error(`API Error: ${res.status}`);
        
        const data = await res.json();
        
        if (data.items && data.items.length > 0) {
          const fetchedVideos: VideoData[] = data.items.map((item: any) => ({
            id: item.id.videoId,
            title: decodeHtmlEntities(item.snippet.title),
            thumbnail: item.snippet.thumbnails.medium.url || item.snippet.thumbnails.default.url,
            channelName: item.snippet.channelTitle,
            publishedAt: item.snippet.publishedAt,
            category: activeCategory === 'All' ? 'Farming Tips' : activeCategory,
          }));
          
          setVideos(fetchedVideos);
          sessionStorage.setItem(cacheKey, JSON.stringify(fetchedVideos));
        } else {
          setVideos([]);
        }
      } catch (err: any) {
        console.error('YouTube API Fetch Error', err);
        setError('Failed to fetch videos from YouTube. Showing fallback videos.');
        setVideos(FALLBACK_VIDEOS);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search
    const timer = setTimeout(() => {
       fetchVideos();
    }, 500);
    
    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  const decodeHtmlEntities = (text: string) => {
    const textArea = document.createElement('textarea');
    textArea.innerHTML = text;
    return textArea.value;
  };

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pt-2 pb-24 relative z-0">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-orange-500 font-serif flex items-center gap-3">
            <Youtube className="w-9 h-9 text-red-600 drop-shadow-sm" /> 
            {isHi ? 'डीडी किसान लाइव व वीडियो' : 'DD Kisan Videos'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            {isHi ? 'किसानों के लिए आधिकारिक शैक्षिक सामग्री और कृषि समाचार।' : 'Official educational content and agricultural news for farmers.'}
          </p>
        </div>
      </motion.div>

      {/* Warning/Error Banner */}
      {error && (
        <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 p-4 rounded-xl flex items-start gap-3 text-amber-800 dark:text-amber-400">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm font-medium">
             <p>{error}</p>
             {error.includes('missing') && (
               <p className="mt-1 text-xs opacity-80">Developer Note: Add `VITE_YOUTUBE_API_KEY=your_key` to your `.env` file to fetch real videos dynamically.</p>
             )}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4 items-center mb-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 w-full md:w-auto">
          {CATEGORIES.map(c => (
            <button 
              key={c}
              onClick={() => { setActiveCategory(c); setPlayingId(null); }}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${
                activeCategory === c 
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20' 
                  : 'bg-white/50 dark:bg-black/40 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            value={searchQuery} 
            onChange={e => { setSearchQuery(e.target.value); setPlayingId(null); }} 
            placeholder={isHi ? 'वीडियो खोजें...' : 'Search videos...'} 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-red-500 outline-none shadow-sm text-sm" 
          />
        </div>
      </div>

      {/* Video Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
               <div className="aspect-video skeleton-pulse bg-slate-200 dark:bg-slate-800" />
               <div className="p-4 space-y-3">
                  <div className="h-4 skeleton-pulse bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                  <div className="h-4 skeleton-pulse bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
               </div>
            </div>
          ))}
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-20 px-4 glass-card border-dashed">
          <Youtube className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">No videos found</h2>
          <p className="text-slate-500 mt-2 text-sm max-w-sm mx-auto">Try adjusting your search terms or selecting a different category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {videos.map((v, i) => (
              <motion.div 
                layout
                key={v.id}
                initial={{ opacity: 0, y: 15 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }} 
                className="glass-card overflow-hidden group hover:border-red-500/40 border border-slate-200/60 dark:border-slate-800/60 shadow-sm flex flex-col"
              >
                {/* Embed Playback / Thumbnail */}
                <div className="aspect-video bg-black relative w-full overflow-hidden">
                  {playingId === v.id ? (
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={`https://www.youtube.com/embed/${v.id}?autoplay=1`} 
                      title={v.title} 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="absolute inset-0 z-10"
                    ></iframe>
                  ) : (
                    <div 
                       className="w-full h-full relative cursor-pointer"
                       onClick={() => setPlayingId(v.id)}
                    >
                      <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                         <div className="w-16 h-16 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                            <Play className="w-8 h-8 ml-1" fill="currentColor" />
                         </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Video Info */}
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug mb-2 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
                      {v.title}
                    </h4>
                    <span className="inline-block mb-3 text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700">
                      {v.category}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-slate-500 font-medium pt-3 border-t border-slate-100 dark:border-slate-800/50">
                    <span className="flex items-center gap-1"><Youtube className="w-4 h-4 text-slate-400" /> {v.channelName}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-slate-400" /> {formatDate(v.publishedAt)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

    </div>
  );
}
