import { useState, useEffect, useRef } from 'react';
import { Send, Trash2, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';

const SUGGESTED = [
  'What is a pointer in C?',
  'Explain recursion with example',
  'What is Big-O notation?',
  'How does React useState work?',
  'Difference between TCP and UDP',
  'What is machine learning?',
];

export const AIChat = () => {
  const { messages, sendMessage, clearMessages } = useApp();
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    setInput('');
    setIsTyping(true);
    sendMessage(text.trim());
    setTimeout(() => setIsTyping(false), 1000);
  };

  const fmt = (iso: string) => new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 mb-4 flex items-center justify-between text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg flex items-center gap-2">
              EASY WEB AI Tutor <Sparkles className="w-4 h-4 text-yellow-300" />
            </h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-indigo-200">Online • Ask any programming question</span>
            </div>
          </div>
        </div>
        <button onClick={clearMessages} className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
          <Trash2 className="w-3.5 h-3.5" /> Clear
        </button>
      </div>

      {/* Suggested questions */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
        {SUGGESTED.map(q => (
          <button key={q} onClick={() => handleSend(q)}
            className="flex-shrink-0 text-xs bg-indigo-50 text-indigo-600 border border-indigo-200 px-3 py-1.5 rounded-full hover:bg-indigo-100 transition-colors whitespace-nowrap">
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm ${
              msg.sender === 'ai' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-600'
            }`}>
              {msg.sender === 'ai' ? <Bot className="w-4 h-4" /> : (user?.name?.charAt(0) || <UserIcon className="w-4 h-4" />)}
            </div>
            <div className={`max-w-[80%] ${msg.sender === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.sender === 'ai'
                  ? 'bg-white border border-gray-100 text-gray-800 rounded-tl-none shadow-sm'
                  : 'bg-indigo-600 text-white rounded-tr-none'
              }`}>
                {msg.content}
              </div>
              <span className="text-xs text-gray-400">{fmt(msg.timestamp)}</span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center h-4">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="mt-4">
        <div className="flex gap-2 bg-white border border-gray-200 rounded-2xl p-2 shadow-sm focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Ask any programming question..."
            className="flex-1 px-3 py-2 text-sm bg-transparent focus:outline-none text-gray-800 placeholder-gray-400"
          />
          <Button onClick={() => handleSend()} disabled={!input.trim()} size="sm" className="rounded-xl gap-1.5 px-4">
            <Send className="w-4 h-4" /> Send
          </Button>
        </div>
        <p className="text-xs text-gray-400 text-center mt-2">Ask about Python, JavaScript, DSA, ML, Web Dev, and more.</p>
      </div>
    </div>
  );
};
