import { useI18n } from "@/lib/i18n";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Mic, User } from "lucide-react";
import { api } from "@/lib/api";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export default function AIAssistant() {
  const { t } = useI18n();
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Namaste! 🙏 I'm your AI farming assistant. Ask me anything about crops, weather, prices, or diseases.", sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    const res = await api.sendAIMessage(input);
    setMessages(prev => [...prev, { id: Date.now() + 1, text: res.reply, sender: 'bot' }]);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl flex flex-col h-[calc(100vh-7rem)]">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-4">
        <Bot className="w-6 h-6 text-primary" /> {t('aiAssistant')}
      </h1>

      <div className="flex-1 overflow-auto space-y-3 pr-2">
        {messages.map((msg) => (
          <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'gradient-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md'}`}>
              {msg.text}
            </div>
            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-accent-foreground" />
              </div>
            )}
          </motion.div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
              <span className="w-2 h-2 bg-muted-foreground rounded-full animate-typing" style={{ animationDelay: '0s' }} />
              <span className="w-2 h-2 bg-muted-foreground rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
              <span className="w-2 h-2 bg-muted-foreground rounded-full animate-typing" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="mt-4 flex gap-2">
        <button className="p-3 rounded-xl bg-muted text-foreground hover:bg-muted/80 transition-colors">
          <Mic className="w-5 h-5" />
        </button>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder={t('typeMessage')} className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
        <button onClick={sendMessage} disabled={loading || !input.trim()} className="px-4 rounded-xl gradient-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
