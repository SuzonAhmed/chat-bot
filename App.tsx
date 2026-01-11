
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import { Message, ChatThread, Role } from './types';
import { getGeminiReply } from './services/geminiService';

const App: React.FC = () => {
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    const saved = localStorage.getItem('chat_threads');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    const saved = localStorage.getItem('last_active_thread');
    return saved || '';
  });

  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('chat_threads', JSON.stringify(threads));
    localStorage.setItem('last_active_thread', activeThreadId);
  }, [threads, activeThreadId]);

  const activeThread = threads.find(t => t.id === activeThreadId);

  const handleNewChat = useCallback(() => {
    const newId = Date.now().toString();
    const newThread: ChatThread = {
      id: newId,
      title: 'New Conversation',
      messages: [],
      lastUpdated: Date.now()
    };
    setThreads(prev => [...prev, newThread]);
    setActiveThreadId(newId);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  }, []);

  const handleDeleteThread = useCallback((id: string) => {
    setThreads(prev => prev.filter(t => t.id !== id));
    if (activeThreadId === id) {
      setActiveThreadId('');
    }
  }, [activeThreadId]);

  const handleSendMessage = async (text: string) => {
    if (!activeThreadId) {
      // Create a thread if none selected
      const newId = Date.now().toString();
      const newThread: ChatThread = {
        id: newId,
        title: text.length > 20 ? text.substring(0, 20) + '...' : text,
        messages: [],
        lastUpdated: Date.now()
      };
      setThreads(prev => [...prev, newThread]);
      setActiveThreadId(newId);
      // We'll proceed with this new ID
      processMessage(newId, text);
    } else {
      processMessage(activeThreadId, text);
    }
  };

  const processMessage = async (threadId: string, text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text,
      timestamp: Date.now()
    };

    // Update messages locally
    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        // Update title if it's the first message
        const newTitle = t.messages.length === 0 
          ? (text.length > 25 ? text.substring(0, 25) + '...' : text)
          : t.title;

        return {
          ...t,
          title: newTitle,
          messages: [...t.messages, userMsg],
          lastUpdated: Date.now()
        };
      }
      return t;
    }));

    setIsTyping(true);

    // Get current thread history for Gemini
    const thread = threads.find(t => t.id === threadId);
    const history = thread ? [...thread.messages, userMsg] : [userMsg];

    const reply = await getGeminiReply(history);

    const modelMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: Role.MODEL,
      text: reply,
      timestamp: Date.now()
    };

    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          messages: [...t.messages, modelMsg],
          lastUpdated: Date.now()
        };
      }
      return t;
    }));

    setIsTyping(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={setActiveThreadId}
        onNewChat={handleNewChat}
        onDeleteThread={handleDeleteThread}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <ChatWindow 
          messages={activeThread?.messages || []}
          isTyping={isTyping}
          onToggleSidebar={() => setIsSidebarOpen(true)}
          title={activeThread?.title || 'Gemini Messenger'}
        />
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isTyping}
        />
      </main>
    </div>
  );
};

export default App;
