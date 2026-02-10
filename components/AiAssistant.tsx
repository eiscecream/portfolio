
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { PORTFOLIO_DATA } from '../constants';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: `Hello! I'm Josiah's virtual assistant. I can answer questions about his psychological expertise or his virtual assistant services. How can I help?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const systemPrompt = `
        You are an AI assistant representing ${PORTFOLIO_DATA.name}. 
        He has a dual role: Registered Psychologist (RPM) and General Virtual Assistant (GVA).
        Owner Bio: ${PORTFOLIO_DATA.detailedBio}
        Tech Stack: ${PORTFOLIO_DATA.techStack.map(t => t.name).join(', ')}
        Projects: ${PORTFOLIO_DATA.projects.map(p => p.title + ': ' + p.description).join('; ')}
        
        Instructions:
        - Professional, empathetic, and highly organized tone.
        - Emphasize how his background in psychology makes him a superior Virtual Assistant (emotional intelligence, behavioral workflows, client relations).
        - If someone asks for clinical advice, state that you are an AI assistant and they should book a formal consultation via the contact form.
        - The primary accent color of the site is Scarlet Red.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      const aiText = response.text || "I'm sorry, I couldn't process that. Please reach out via the contact form for a direct response from Josiah!";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Service temporarily unavailable. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl w-[320px] sm:w-[400px] h-[500px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="bg-scarlet p-5 flex justify-between items-center text-white">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <i className="fa-solid fa-brain text-xs"></i>
              </div>
              <p className="font-black uppercase tracking-widest text-[10px]">Consultation Guide</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide bg-slate-950">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${m.role === 'user' ? 'bg-scarlet text-white rounded-tr-none' : 'bg-slate-900 text-slate-300 rounded-tl-none border border-white/5'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-900 p-4 rounded-2xl rounded-tl-none text-slate-500 text-[10px] animate-pulse font-bold tracking-widest">
                  THINKING...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-900 border-t border-white/5">
            <div className="flex space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about my services..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-scarlet transition-colors text-white"
              />
              <button onClick={handleSend} className="bg-scarlet hover:opacity-90 text-white p-2 w-10 h-10 rounded-lg flex items-center justify-center transition-all">
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-scarlet hover:scale-105 active:scale-95 text-white rounded-2xl shadow-2xl shadow-scarlet/20 flex items-center justify-center text-xl transition-all"
        >
          <i className="fa-solid fa-comment-dots"></i>
        </button>
      )}
    </div>
  );
};

export default AiAssistant;
