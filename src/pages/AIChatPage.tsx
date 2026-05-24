import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User, Trash2, Wand2 } from 'lucide-react';
import { getGreeting, generateResponse, createMessage } from '../data/aiChat';
import type { ChatMessage } from '../data/aiChat';

interface Props {
  userSign: string;
}

const suggestedQuestions = [
  "What does love look like for me this month?",
  "How are the current planetary transits affecting me?",
  "What career path aligns with my cosmic blueprint?",
  "Tell me about Mercury retrograde",
  "What spiritual practices suit my sign?",
  "How can I attract more abundance?",
];

export default function AIChatPage({ userSign }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage('assistant', getGreeting()),
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg = createMessage('user', messageText);
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateResponse(messageText);
      const signContext = `\n\n_Reading personalized for ${userSign}_ ♾️`;
      const assistantMsg = createMessage('assistant', response + signContext);
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 1500);
  };

  const handleClear = () => {
    setMessages([createMessage('assistant', getGreeting())]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatMessage = (content: string) => {
    // Convert simple markdown-like formatting to safe React nodes.
    const paragraphs = content.split('\n\n');
    return paragraphs.map((para, pIdx) => {
      const lines = para.split('\n');
      const nodes: React.ReactNode[] = [];

      lines.forEach((line, lIdx) => {
        let lastIndex = 0;
        const parts: React.ReactNode[] = [];
        const mdRegex = /(\*\*(.*?)\*\*|_(.*?)_)/g;
        let match: RegExpExecArray | null;

        while ((match = mdRegex.exec(line)) !== null) {
          const full = match[0];
          const bold = match[2];
          const italic = match[3];
          const idx = match.index;
          if (idx > lastIndex) parts.push(line.slice(lastIndex, idx));
          if (bold) parts.push(<strong key={`b-${pIdx}-${lIdx}-${idx}`} className="text-star-white">{bold}</strong>);
          else if (italic) parts.push(<em key={`i-${pIdx}-${lIdx}-${idx}`} className="text-cosmic-purple/70">{italic}</em>);
          lastIndex = idx + full.length;
        }
        if (lastIndex < line.length) parts.push(line.slice(lastIndex));

        nodes.push(
          <span key={`line-${pIdx}-${lIdx}`}>{parts}</span>
        );

        if (lIdx < lines.length - 1) nodes.push(<br key={`br-${pIdx}-${lIdx}`} />);
      });

      return (
        <p key={`p-${pIdx}`} className={pIdx === 0 ? undefined : 'mt-2'}>
          {nodes}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col h-full chat-height">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center animate-pulse-glow">
            <Wand2 size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-star-white">AI Astrologer</h2>
            <p className="text-xs text-cosmic-green flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cosmic-green" />
              Online
            </p>
          </div>
        </div>
        <button
          onClick={handleClear}
          aria-label="Clear chat"
          className="p-2 rounded-lg hover:bg-nebula-700/50 text-star-dim transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 animate-fade-in-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'assistant'
                ? 'bg-gradient-to-br from-cosmic-purple/40 to-cosmic-blue/40'
                : 'bg-gradient-to-br from-cosmic-pink/40 to-cosmic-purple/40'
            }`}>
              {msg.role === 'assistant' ? <Bot size={14} className="text-cosmic-purple" /> : <User size={14} className="text-cosmic-pink" />}
            </div>
            <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : ''}`}>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'assistant'
                  ? 'glass text-star-dim rounded-tl-md'
                  : 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white rounded-tr-md'
              }`}>
                <div>
                  {formatMessage(msg.content)}
                </div>
              </div>
              <p className="text-[10px] text-star-dim/50 mt-1 px-2">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3 animate-fade-in-up">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cosmic-purple/40 to-cosmic-blue/40 flex items-center justify-center">
              <Bot size={14} className="text-cosmic-purple" />
            </div>
            <div className="glass rounded-2xl rounded-tl-md px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cosmic-purple animate-bounce delay-0" />
                <span className="w-2 h-2 rounded-full bg-cosmic-purple animate-bounce delay-150" />
                <span className="w-2 h-2 rounded-full bg-cosmic-purple animate-bounce delay-300" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div className="py-3">
          <p className="text-xs text-star-dim mb-2 flex items-center gap-1.5">
            <Sparkles size={12} className="text-cosmic-gold" />
            Suggested questions
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="shrink-0 text-xs px-3 py-2 glass rounded-xl text-star-dim hover:text-star-white hover:bg-nebula-600/30 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="pt-3">
        <div className="glass rounded-2xl flex items-center gap-2 px-4 py-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask the cosmos anything..."
            aria-label="Message input"
            className="flex-1 bg-transparent text-sm text-star-white placeholder-star-dim/50 focus:outline-none py-1"
            disabled={isTyping}
          />
          <button
            onClick={() => handleSend()}
            aria-label="Send message"
            disabled={!input.trim() || isTyping}
            className="w-9 h-9 rounded-xl bg-gradient-to-r from-cosmic-purple to-cosmic-blue flex items-center justify-center text-white disabled:opacity-30 transition-opacity shrink-0"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
