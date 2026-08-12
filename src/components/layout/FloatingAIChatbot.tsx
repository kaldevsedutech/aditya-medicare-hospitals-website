import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User, Sparkles, Phone, Calendar } from 'lucide-react';
import { ChatMessage } from '../../types';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface FloatingAIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAppointment: () => void;
}

export const FloatingAIChatbot: React.FC<FloatingAIChatbotProps> = ({ isOpen, onClose, onOpenAppointment }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: `Hello! Welcome to Aditya Medicare Hospitals, Guntur. I am your 24/7 AI Medical Assistant. How can I guide your health journey today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'MISSO Robotic Surgery details?',
    'Who is the Chief Orthopedic Surgeon?',
    '24/7 Emergency Cath Lab process?',
    'Location & OPD Timings?',
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSend = async (textToSend?: string) => {
    const userMessageText = textToSend || input;
    if (!userMessageText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessageText,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: 'ast-' + Date.now(),
        sender: 'assistant',
        text: data.reply || 'Thank you for contacting Aditya Medicare Hospitals. How else can I assist you?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const fallbackMsg: ChatMessage = {
        id: 'ast-err-' + Date.now(),
        sender: 'assistant',
        text: `Thank you for reaching out to Aditya Medicare Hospitals. For immediate doctor appointments, call 0863-294-4445 or 24/7 Emergency at 0863-294-4444.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[92vw] sm:w-[380px] h-[540px] rounded-3xl bg-slate-950/95 backdrop-blur-2xl border border-cyan-500/30 text-white shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-[#081d36] to-slate-900 border-b border-cyan-500/20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/30">
              <div className="w-full h-full bg-slate-950 rounded-[10px] overflow-hidden flex items-center justify-center">
                <img
                  src="/resources/gifs/chatbot.gif"
                  alt="Aditya AI Assistant"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
          </div>

          <div>
            <h4 className="text-sm font-bold text-white flex items-center space-x-1.5">
              <span>Aditya AI Care Navigator</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </h4>
            <p className="text-[10px] text-emerald-400 font-mono">ONLINE • 24/7 HEALTH ASSISTANT</p>
          </div>
        </div>

        <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-950/60">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex items-start space-x-2.5 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div
                className={`w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 border border-cyan-500/40 shadow-md'
                }`}
              >
                {isUser ? (
                  <User className="w-4 h-4" />
                ) : (
                  <img
                    src="/resources/gifs/chatbot.gif"
                    alt="AI Bot"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${isUser ? 'bg-cyan-500 text-slate-950 font-medium' : 'bg-slate-900 border border-slate-800 text-slate-200'}`}>
                <p>{msg.text}</p>
                <span className={`block text-[9px] mt-1 font-mono ${isUser ? 'text-slate-900/70 text-right' : 'text-slate-500'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center space-x-2 text-xs text-cyan-400 bg-slate-900/80 p-3 rounded-2xl border border-slate-800 w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
            <span className="text-[11px] font-mono text-slate-400 ml-1">Consulting Medical Knowledge Base...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="px-3 py-2 bg-slate-900/80 border-t border-slate-800/80 flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-cyan-500/20 text-[10px] text-cyan-300 font-medium border border-slate-700/60 whitespace-nowrap transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Action Footer Bar */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
        <label htmlFor="chatbot-input" className="sr-only">Ask AI medical question or search doctor</label>
        <input
          id="chatbot-input"
          name="chatQuery"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask medical question or search doctor..."
          aria-label="Ask medical question or search doctor"
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          aria-label="Send Message to AI Assistant"
          className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Direct Call / Booking Quick Strip */}
      <div className="bg-slate-900/90 px-3 py-1.5 border-t border-slate-800 flex items-center justify-between text-[11px]">
        <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="text-red-400 font-bold flex items-center space-x-1">
          <Phone className="w-3 h-3" />
          <span>Call Emergency (24/7)</span>
        </a>

        <button onClick={onOpenAppointment} className="text-cyan-400 font-bold flex items-center space-x-1 cursor-pointer">
          <Calendar className="w-3 h-3" />
          <span>Book OPD Slot</span>
        </button>
      </div>
    </div>
  );
};
