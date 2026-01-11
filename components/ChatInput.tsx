
import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  return (
    <div className="p-4 bg-white border-t border-slate-100 sticky bottom-0 z-10">
      <div className="max-w-4xl mx-auto flex items-end gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all">
        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <i className="fa-solid fa-plus"></i>
        </button>
        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 bg-transparent border-none focus:ring-0 text-slate-700 py-2 resize-none max-h-[150px]"
          disabled={disabled}
        />
        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <i className="fa-solid fa-face-smile"></i>
        </button>
        <button 
          onClick={handleSubmit}
          disabled={!input.trim() || disabled}
          className={`
            w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0
            ${input.trim() && !disabled 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-100 hover:scale-105 active:scale-95' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
          `}
        >
          <i className="fa-solid fa-paper-plane text-sm"></i>
        </button>
      </div>
      <p className="text-[10px] text-center text-slate-400 mt-2">
        Gemini may provide inaccurate info.
      </p>
    </div>
  );
};

export default ChatInput;
