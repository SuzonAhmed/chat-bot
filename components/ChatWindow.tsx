
import React, { useEffect, useRef } from 'react';
import { Message, Role } from '../types';

interface ChatWindowProps {
  messages: Message[];
  isTyping: boolean;
  onToggleSidebar: () => void;
  title: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isTyping, onToggleSidebar, title }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
      {/* Header */}
      <header className="h-16 px-6 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleSidebar}
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <div>
            <h2 className="font-bold text-slate-800">{title}</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-slate-400 font-medium">Gemini 3 Flash</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
            <i className="fa-solid fa-phone"></i>
          </button>
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
            <i className="fa-solid fa-video"></i>
          </button>
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
            <i className="fa-solid fa-circle-info"></i>
          </button>
        </div>
      </header>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 max-w-sm mx-auto text-center space-y-4">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 text-3xl">
               <i className="fa-solid fa-message"></i>
            </div>
            <p className="text-lg font-semibold text-slate-600">Start a new conversation</p>
            <p className="text-sm leading-relaxed">
              Ask Gemini anything! Try sending a simple "Hi" or ask for a short story.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex ${msg.role === Role.USER ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`
                max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base
                ${msg.role === Role.USER 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'}
              `}>
                <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-1 text-right opacity-60`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))
        )}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default ChatWindow;
