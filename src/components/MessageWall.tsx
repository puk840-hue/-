import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, User, Clock } from 'lucide-react';

interface SharedMessage {
  id: string;
  text: string;
  author: string;
  createdAt: number;
}

export default function MessageWall() {
  const [messages, setMessages] = useState<SharedMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/messages');
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, author: '선생님' }),
      });
      if (res.ok) {
        setInput('');
        fetchMessages();
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-rose-100 shadow-lg overflow-hidden flex flex-col h-[500px]">
      <div className="p-4 bg-rose-50 border-b border-rose-100 flex items-center gap-2">
        <MessageSquare className="text-rose-500" size={20} />
        <h3 className="font-bold text-rose-900">우리들의 응원 한마디</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 bg-rose-50/30 rounded-xl border border-rose-50"
            >
              <p className="text-gray-800 text-sm mb-2">{msg.text}</p>
              <div className="flex justify-between items-center text-[10px] text-gray-400">
                <span className="flex items-center gap-1">
                  <User size={10} /> {msg.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={10} /> {new Date(msg.createdAt).toLocaleTimeString()}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white border-t border-rose-100 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="동료 교사들에게 응원을 남겨주세요..."
          className="flex-1 p-2 bg-rose-50/50 border border-rose-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:opacity-50 transition-colors"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
