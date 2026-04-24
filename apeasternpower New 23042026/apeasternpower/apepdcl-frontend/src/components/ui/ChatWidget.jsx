import React, { useState, useEffect, useRef } from 'react';
import { BotMessageSquare, X, Send, User, Paperclip } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardBody } from './Card';
import Button from './Button';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hello! I am Vidyut, your APEPDCL virtual assistant. How can I help you today?', isBot: true }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I'm sorry, I couldn't understand that. You can ask me about Bill Payment, New Connections, or Power Outages.";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes('bill') || lower.includes('pay')) {
        botResponse = "You can view and pay your bills directly from the 'View & Pay Bill' option on our homepage. Need help finding your SCNO?";
      } else if (lower.includes('outage') || lower.includes('power cut')) {
        botResponse = "If you are experiencing a power outage, please check our 'Outage Status' page or call our 24x7 toll-free number at 1912.";
      } else if (lower.includes('new connection')) {
        botResponse = "You can apply for a New Connection (LT or HT) through our online portal under Consumer Services.";
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 1000);
  };

  return (
    <>
      {/* Chat toggle button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Vidyut AI assistant"
          className="fixed bottom-6 right-6 w-14 h-14 bg-brand-600 hover:bg-brand-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 z-50 animate-bounce"
        >
          <BotMessageSquare size={26} strokeWidth={2} className="drop-shadow-sm" aria-hidden />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-neutral-200 flex flex-col h-[500px] max-h-[80vh] animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-700 to-brand-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <BotMessageSquare size={18} className="text-white" strokeWidth={2} aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Vidyut Assistant</h3>
                <p className="text-[10px] text-brand-100 uppercase tracking-wide">Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-neutral-50 flex flex-col gap-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 max-w-[85%] ${msg.isBot ? 'self-start' : 'self-end flex-row-reverse'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.isBot ? 'bg-brand-100 text-brand-600' : 'bg-neutral-200 text-neutral-600'}`}>
                  {msg.isBot ? <BotMessageSquare size={12} strokeWidth={2} aria-hidden /> : <User size={12} aria-hidden />}
                </div>
                <div className={`p-3 rounded-2xl text-sm ${msg.isBot ? 'bg-white border border-neutral-200 text-neutral-800 rounded-tl-none shadow-sm' : 'bg-brand-600 text-white rounded-tr-none shadow-md'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-neutral-100">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <button type="button" className="p-2 text-neutral-400 hover:text-brand-600 transition-colors">
                <Paperclip size={18} />
              </button>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 h-10 px-3 text-sm bg-neutral-100 border-transparent rounded-full focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className={`p-2.5 rounded-full flex items-center justify-center transition-all ${
                  input.trim() ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-md' : 'bg-neutral-100 text-neutral-400'
                }`}
              >
                <Send size={16} className={input.trim() ? 'ml-0.5' : ''} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
