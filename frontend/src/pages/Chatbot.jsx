import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Chatbot = () => {
  const { addActivity } = useAuth();
  const [messages, setMessages] = useState([
    { role: 'system', content: "Hello! I am PlantGuard AI, your intelligent agricultural assistant. How can I help you with your crops today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/chat', {
        message: userMessage,
        history: messages
      });
      
      setMessages([...newMessages, { role: 'system', content: response.data.response }]);
      addActivity('chat', 'Chatbot Interaction', `Asked: "${userMessage}"`);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([...newMessages, { role: 'system', content: "Sorry, I am having trouble connecting to my brain right now." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">AI Agriculture Assistant</h1>
        <p className="text-zinc-400">Ask questions about treatments, fertilizers, and crop care.</p>
      </div>

      <div className="flex-1 glass-card overflow-hidden flex flex-col relative border-neon-green/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 blur-[80px] rounded-full pointer-events-none"></div>
        
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${
                msg.role === 'user' ? 'bg-gradient-to-tr from-emerald-600 to-green-400 text-zinc-950' : 'bg-white/10 border border-neon-green/30 text-neon-green'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Sprout size={20} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-gradient-to-br from-emerald-600/20 to-green-500/20 border border-emerald-500/30 text-white rounded-tr-sm' 
                  : 'bg-white/5 border border-white/10 text-zinc-300 rounded-tl-sm'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex gap-4 max-w-[85%]"
            >
              <div className="shrink-0 h-10 w-10 rounded-xl flex items-center justify-center bg-white/10 border border-neon-green/30 text-neon-green">
                <Sprout size={20} />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-zinc-300 rounded-tl-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-neon-green animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 rounded-full bg-neon-green animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/5 bg-zinc-950/50 backdrop-blur-md">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about plant diseases..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-14 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/50 transition-all"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-2 bg-gradient-to-r from-emerald-600 to-green-500 rounded-lg text-white disabled:opacity-50 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all"
            >
              <Send size={20} />
            </button>
          </form>
          <div className="text-center mt-2">
            <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">Powered by Gemini AI Engine</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
