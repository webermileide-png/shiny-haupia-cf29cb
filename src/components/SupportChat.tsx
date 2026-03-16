import { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Paperclip,
  Smile,
  Search,
  ChevronDown,
  Headphones,
  Clock,
  CheckCheck,
  Bot,
  Minus,
  Maximize2,
  Star,
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  status?: 'sent' | 'delivered' | 'read';
}

interface QuickAction {
  label: string;
  message: string;
  icon: React.ReactNode;
}

const QUICK_ACTIONS: QuickAction[] = [
  { label: 'Investment Plans', message: "I'd like to know more about your investment plans.", icon: <Star className="w-3.5 h-3.5" /> },
  { label: 'Account Help', message: 'I need help with my account.', icon: <Headphones className="w-3.5 h-3.5" /> },
  { label: 'Transaction Issue', message: 'I have an issue with a recent transaction.', icon: <Clock className="w-3.5 h-3.5" /> },
  { label: 'Getting Started', message: 'How do I get started with investing?', icon: <Search className="w-3.5 h-3.5" /> },
];

const AUTO_REPLIES: Record<string, string> = {
  'investment': "Great question! We offer a variety of investment plans tailored to different risk profiles and goals. You can explore our plans at the Investment Plans page, or I can walk you through the options. What's your investment goal?",
  'account': "I'd be happy to help with your account! Could you let me know what specific issue you're experiencing? Common topics include password resets, profile updates, and verification status.",
  'transaction': "I understand transaction issues can be concerning. Let me help! Could you provide your transaction ID or describe what happened? Our team typically resolves transaction issues within 24 hours.",
  'started': "Welcome to InvestHub! Getting started is easy:\n\n1. Create your account\n2. Complete identity verification\n3. Browse investment categories\n4. Choose a plan that fits your goals\n5. Make your first deposit\n\nWould you like help with any of these steps?",
  'default': "Thanks for reaching out! I'm here to help. Could you tell me more about what you need assistance with? Our team is available 24/7 to support you.",
};

const EMOJI_LIST = ['👍', '👎', '😊', '😢', '🎉', '🔥', '💰', '📈', '💎', '🚀', '❤️', '⭐'];

function getAutoReply(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invest') || lower.includes('plan')) return AUTO_REPLIES['investment'];
  if (lower.includes('account') || lower.includes('password') || lower.includes('profile')) return AUTO_REPLIES['account'];
  if (lower.includes('transaction') || lower.includes('deposit') || lower.includes('withdraw')) return AUTO_REPLIES['transaction'];
  if (lower.includes('start') || lower.includes('begin') || lower.includes('new') || lower.includes('how')) return AUTO_REPLIES['started'];
  return AUTO_REPLIES['default'];
}

export default function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! 👋 Welcome to InvestHub Support. I'm here to help you with any questions about investments, your account, or transactions. How can I assist you today?",
      sender: 'agent',
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setShowQuickActions(false);
    setShowEmoji(false);

    // Simulate delivery status
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, status: 'delivered' } : m))
      );
    }, 500);

    // Simulate read status
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, status: 'read' } : m))
      );
    }, 1000);

    // Simulate agent typing
    setIsTyping(true);
    const replyDelay = 1500 + Math.random() * 1500;

    setTimeout(() => {
      setIsTyping(false);
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: getAutoReply(text),
        sender: 'agent',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, reply]);

      if (!isOpen) {
        setUnreadCount((c) => c + 1);
      }
    }, replyDelay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickAction = (action: QuickAction) => {
    sendMessage(action.message);
  };

  const handleEmojiClick = (emoji: string) => {
    setInput((prev) => prev + emoji);
    setShowEmoji(false);
    inputRef.current?.focus();
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const toggleChat = () => {
    if (isMinimized) {
      setIsMinimized(false);
    } else {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
      {/* Chat Window */}
      {isOpen && (
        <div
          className={`chat-window ${isMinimized ? 'chat-minimized' : 'chat-expanded'} flex flex-col bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl shadow-2xl overflow-hidden`}
          style={{
            width: isMinimized ? '320px' : '380px',
            height: isMinimized ? '60px' : '560px',
            maxHeight: 'calc(100vh - 120px)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 gold-gradient shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-[#151515]/20 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-[#151515]" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#FF9F0D]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#151515] text-sm leading-tight">
                  InvestHub Support
                </h3>
                <p className="text-[#151515]/70 text-xs">Online • Avg. reply &lt; 2 min</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1.5 hover:bg-[#151515]/10 rounded-lg transition-colors"
                aria-label="Minimize chat"
              >
                <Minus className="w-4 h-4 text-[#151515]" />
              </button>
              <button
                onClick={() => setIsMinimized(false)}
                className="p-1.5 hover:bg-[#151515]/10 rounded-lg transition-colors"
                aria-label="Expand chat"
              >
                <Maximize2 className="w-4 h-4 text-[#151515]" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-[#151515]/10 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4 text-[#151515]" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-messages">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} chat-message-enter`}
                  >
                    {msg.sender === 'agent' && (
                      <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center mr-2 shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-[#151515]" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] text-[#151515] rounded-br-md'
                          : 'bg-[#252525] text-white/90 rounded-bl-md border border-[#333]'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <div
                        className={`flex items-center gap-1 mt-1.5 ${
                          msg.sender === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <span
                          className={`text-[10px] ${
                            msg.sender === 'user' ? 'text-[#151515]/60' : 'text-white/40'
                          }`}
                        >
                          {formatTime(msg.timestamp)}
                        </span>
                        {msg.sender === 'user' && msg.status && (
                          <CheckCheck
                            className={`w-3 h-3 ${
                              msg.status === 'read' ? 'text-[#151515]/80' : 'text-[#151515]/40'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start gap-2 chat-message-enter">
                    <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-[#151515]" />
                    </div>
                    <div className="bg-[#252525] border border-[#333] px-4 py-3 rounded-2xl rounded-bl-md">
                      <div className="flex gap-1.5">
                        <span className="typing-dot w-2 h-2 rounded-full bg-[#FF9F0D]" />
                        <span
                          className="typing-dot w-2 h-2 rounded-full bg-[#FF9F0D]"
                          style={{ animationDelay: '0.15s' }}
                        />
                        <span
                          className="typing-dot w-2 h-2 rounded-full bg-[#FF9F0D]"
                          style={{ animationDelay: '0.3s' }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Actions */}
              {showQuickActions && messages.length <= 1 && (
                <div className="px-4 pb-2 shrink-0">
                  <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2 font-medium">
                    Quick Actions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_ACTIONS.map((action) => (
                      <button
                        key={action.label}
                        onClick={() => handleQuickAction(action)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252525] border border-[#333] text-white/80 text-xs hover:border-[#FF9F0D] hover:text-[#FF9F0D] transition-all duration-200"
                      >
                        {action.icon}
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Emoji Picker */}
              {showEmoji && (
                <div className="px-4 pb-2 shrink-0">
                  <div className="bg-[#252525] border border-[#333] rounded-xl p-2 flex flex-wrap gap-1">
                    {EMOJI_LIST.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => handleEmojiClick(emoji)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#333] transition-colors text-base"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-3 py-3 border-t border-[#2a2a2a] bg-[#1a1a1a] shrink-0"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-white/40 hover:text-[#FF9F0D] transition-colors rounded-lg hover:bg-[#252525]"
                  aria-label="Attach file"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowEmoji(!showEmoji)}
                  className={`p-2 transition-colors rounded-lg hover:bg-[#252525] ${
                    showEmoji ? 'text-[#FF9F0D]' : 'text-white/40 hover:text-[#FF9F0D]'
                  }`}
                  aria-label="Toggle emoji picker"
                >
                  <Smile className="w-4 h-4" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-[#252525] border border-[#333] rounded-xl px-3.5 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF9F0D] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 rounded-xl gold-gradient text-[#151515] disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#FF9F0D]/20 transition-all duration-200"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Footer */}
              <div className="px-4 py-1.5 text-center border-t border-[#2a2a2a] shrink-0">
                <p className="text-[10px] text-white/25">
                  Powered by InvestHub Support • 24/7 Assistance
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        onClick={toggleChat}
        className="group relative w-14 h-14 rounded-full gold-gradient shadow-lg shadow-[#FF9F0D]/30 flex items-center justify-center hover:shadow-xl hover:shadow-[#FF9F0D]/40 transition-all duration-300 hover:scale-105 active:scale-95 chat-button-pulse"
        aria-label="Toggle support chat"
      >
        {isOpen ? (
          <ChevronDown className="w-6 h-6 text-[#151515] transition-transform" />
        ) : (
          <MessageCircle className="w-6 h-6 text-[#151515] transition-transform" />
        )}

        {/* Unread Badge */}
        {unreadCount > 0 && !isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
