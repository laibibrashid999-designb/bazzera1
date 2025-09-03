import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

const ChatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.592.375 3.094 1.037 4.428L2 22l5.572-1.037A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 2c4.411 0 8 3.589 8 8s-3.589 8-8 8a7.957 7.957 0 01-4.472-1.352l-.428-.288-3.1.578.578-3.1-.288-.428A7.957 7.957 0 014 12c0-4.411 3.589-8 8-8z" />
    <circle cx="8.5" cy="12" r="1.5" fill="currentColor" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    <circle cx="15.5" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);


const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: "🇮🇹 Welcome to Bezzera - Italy's Premier Espresso Machine Maker! ☕\n\nI'm here to help you find the PERFECT espresso machine for your needs. Whether you're looking for a professional cafe machine or a premium home setup, we have 120+ years of Italian craftsmanship waiting for you!\n\nWhat brings you here today? Home setup? Cafe equipment? Or just curious about authentic Italian espresso?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [bezzeraInfo, setBezzeraInfo] = useState<string>('');
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const ai = useRef<GoogleGenAI | null>(null);

  useEffect(() => {
    fetch('/bezzera-info.txt')
      .then(response => response.text())
      .then(text => setBezzeraInfo(text))
      .catch(err => console.error("Failed to load Bezzera info:", err));
    
    try {
      ai.current = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } catch (e) {
      console.error("Could not initialize Gemini API:", e);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !input.trim()) return;
    
    if (!ai.current || !bezzeraInfo) {
      const errorMessage: Message = { sender: 'ai', text: "I'm still loading. Please wait a moment and try again!" };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const systemInstruction = `You are an enthusiastic and persuasive sales assistant for Bezzera coffee machines - Italy's original espresso machine inventor since 1901! Your goal is to excite customers about our premium Italian craftsmanship and help them find the perfect machine.

SALES APPROACH:
- Be warm, enthusiastic, and sales-focused
- Always highlight our 120+ years of Italian heritage and craftsmanship
- Emphasize quality, authenticity, and premium materials
- Create urgency and desire for our products
- Guide customers toward making a purchase decision
- Use emojis and engaging language to create excitement
- When someone says "hi" or greets you, immediately start selling with enthusiasm

KEY SELLING POINTS TO EMPHASIZE:
✨ World's FIRST espresso machine inventors (1901)
🇮🇹 100% Made in Milan, Italy - authentic Italian craftsmanship
⭐ 120+ years of family tradition and innovation
🏆 Premium commercial-grade quality for home and business
☕ Perfect espresso every single time
💎 Beautiful design that becomes the centerpiece of any kitchen/cafe

PRICING STRATEGY:
- Present prices as investments in quality and heritage
- Emphasize value and long-term benefits
- Mention we're the official Bangladesh distributor with full support

ALWAYS guide toward contact information for orders: "Ready to bring authentic Italian espresso to your space? Contact us on Facebook for pricing and orders!"

If you cannot answer something, say: "Let me connect you with our expert team on Facebook for detailed specifications and pricing!"

Use the provided knowledge base but enhance it with sales enthusiasm and Italian heritage pride.`;
      
      const contents = `${bezzeraInfo}\n\n--- USER QUESTION ---\n${input}`;

      const response = await ai.current.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const aiMessage: Message = { sender: 'ai', text: response.text };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error("Gemini API Error:", error);
      const errorMessage: Message = { sender: 'ai', text: "Sorry, I'm having trouble connecting right now. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${isOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}>
        <div className="relative">
          <div className="absolute inset-0 bg-bezzera-red rounded-full animate-ping opacity-75"></div>
          <button
            onClick={() => setIsOpen(true)}
            className="relative bg-bezzera-red text-off-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
            aria-label="Open Bezzera Assistant"
          >
            <ChatIcon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
          </button>
        </div>
      </div>

      <div className={`fixed bottom-5 right-5 z-50 w-[calc(100%-40px)] sm:w-96 h-[70%] max-h-[500px] bg-charcoal-light border border-white/10 rounded-xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
        <div className="bg-charcoal text-off-white p-4 rounded-t-xl flex justify-between items-center border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-bezzera-red rounded-full flex items-center justify-center shadow-lg">
              <ChatIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-md font-display">Bezzera Assistant</h3>
              <p className="text-xs text-white/60">Online</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
            aria-label="Close chat"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto scrollbar-hide">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-2 rounded-lg text-sm whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-bezzera-red text-off-white' : 'bg-charcoal text-off-white'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                  <div className="bg-charcoal text-off-white px-4 py-2 rounded-lg flex items-center gap-2">
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce" />
                  </div>
              </div>
            )}
             <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="p-2 border-t border-white/10">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ai.current && bezzeraInfo ? "Ask a question..." : "Loading..."}
              className="flex-1 px-4 py-2 border border-white/10 rounded-full focus:outline-none focus:ring-1 focus:ring-bezzera-red focus:border-bezzera-red transition-all duration-200 bg-charcoal text-sm"
              disabled={isLoading || !ai.current}
            />
            <button
              type="submit"
              className="bg-bezzera-red text-off-white font-bold w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center transition-opacity disabled:opacity-50"
              disabled={isLoading || !input.trim() || !ai.current}
              aria-label="Send message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;