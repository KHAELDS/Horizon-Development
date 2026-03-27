import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles, Image as ImageIcon, Trash2 } from 'lucide-react';
import { chatWithFiveMAI } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
  isTyping?: boolean;
}

export default function FiveMAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the Horizon Dev AI. How can I help you with your FiveM server today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ data: string, mimeType: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        const data = base64.split(',')[1];
        setSelectedImage({ data, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const typeMessage = async (text: string) => {
    const messageId = Date.now();
    setMessages(prev => [...prev, { role: 'model', text: '', isTyping: true }]);
    
    let currentText = '';
    const words = text.split(' ');
    
    for (let i = 0; i < words.length; i++) {
      currentText += (i === 0 ? '' : ' ') + words[i];
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { role: 'model', text: currentText, isTyping: true };
        return newMessages;
      });
      // Faster typing for longer responses
      await new Promise(resolve => setTimeout(resolve, 15));
    }

    setMessages(prev => {
      const newMessages = [...prev];
      newMessages[newMessages.length - 1] = { role: 'model', text: text, isTyping: false };
      return newMessages;
    });
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMessage = input.trim();
    const currentImage = selectedImage;
    
    setInput('');
    setSelectedImage(null);
    
    setMessages(prev => [...prev, { 
      role: 'user', 
      text: userMessage || 'Analyzing image...', 
      image: currentImage ? `data:${currentImage.mimeType};base64,${currentImage.data}` : undefined 
    }]);
    
    setIsLoading(true);

    try {
      const history = messages
        .filter(m => !m.isTyping)
        .map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
      
      const response = await chatWithFiveMAI(userMessage || 'Analyze this image and help me.', history, currentImage || undefined);
      setIsLoading(false);
      if (response) {
        await typeMessage(response);
      } else {
        setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error.' }]);
      }
    } catch (error) {
      console.error('AI Error:', error);
      setIsLoading(false);
      setMessages(prev => [...prev, { role: 'model', text: 'I am having trouble connecting right now. Please try again later.' }]);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 gold-gradient text-horizon-dark rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <Bot size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[450px] h-[700px] bg-[#0f0f12] border border-horizon-gold/30 flex flex-col z-50 overflow-hidden shadow-2xl rounded-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 gold-gradient flex items-center justify-between">
              <div className="flex items-center gap-3 text-horizon-dark">
                <div className="p-2 bg-horizon-dark/20 rounded-lg">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-black uppercase italic text-sm leading-none">Horizon Dev AI</h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Multimodal Expert</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-horizon-dark/10 rounded-lg transition-colors text-horizon-dark"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10"
            >
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[90%] p-4 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-horizon-gold text-horizon-dark rounded-tr-none font-medium' 
                      : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                  }`}>
                    <div className="flex items-center gap-2 mb-2 opacity-50 text-[10px] font-black uppercase tracking-widest">
                      {m.role === 'user' ? <User size={10} /> : <Bot size={10} />}
                      {m.role === 'user' ? 'You' : 'Horizon AI'}
                    </div>
                    
                    {m.image && (
                      <div className="mb-3 rounded-lg overflow-hidden border border-black/20">
                        <img src={m.image} alt="Uploaded" className="max-w-full h-auto" />
                      </div>
                    )}

                    <div className="whitespace-pre-wrap leading-relaxed font-mono text-xs">
                      {m.text}
                      {m.isTyping && <span className="inline-block w-2 h-4 bg-horizon-gold ml-1 animate-pulse" />}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 text-gray-200 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                    <Loader2 size={16} className="animate-spin text-horizon-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-white/5 space-y-3">
              {/* Image Preview */}
              {selectedImage && (
                <div className="relative inline-block">
                  <img 
                    src={`data:${selectedImage.mimeType};base64,${selectedImage.data}`} 
                    className="h-20 w-20 object-cover rounded-lg border border-horizon-gold" 
                    alt="Preview"
                  />
                  <button 
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-lg"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-400 hover:text-horizon-gold transition-all"
                  title="Upload Image"
                >
                  <ImageIcon size={20} />
                </button>
                
                <div className="relative flex-grow">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about Lua, ESX, QB-Core..."
                    className="w-full bg-horizon-dark border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-horizon-gold transition-colors"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isLoading || (!input.trim() && !selectedImage)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-horizon-gold hover:text-white disabled:opacity-50 transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
              <p className="text-[9px] text-gray-500 text-center uppercase font-bold tracking-widest">
                Upload screenshots of errors for faster help
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
