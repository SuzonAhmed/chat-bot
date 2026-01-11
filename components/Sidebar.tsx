
import React from 'react';
import { ChatThread } from '../types';

interface SidebarProps {
  threads: ChatThread[];
  activeThreadId: string;
  onSelectThread: (id: string) => void;
  onNewChat: () => void;
  onDeleteThread: (id: string) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  threads, 
  activeThreadId, 
  onSelectThread, 
  onNewChat, 
  onDeleteThread,
  isSidebarOpen,
  toggleSidebar
}) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 lg:hidden" 
          onClick={toggleSidebar}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
              <i className="fa-solid fa-paper-plane"></i>
              <span>Gemini Chat</span>
            </h1>
            <button 
              onClick={onNewChat}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
              title="New Chat"
            >
              <i className="fa-solid fa-pen-to-square"></i>
            </button>
          </div>

          {/* Thread List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {threads.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <i className="fa-regular fa-comment-dots text-3xl mb-2 block"></i>
                <p className="text-sm">No chats yet</p>
              </div>
            ) : (
              threads.sort((a, b) => b.lastUpdated - a.lastUpdated).map((thread) => (
                <div 
                  key={thread.id}
                  className={`
                    group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
                    ${activeThreadId === thread.id 
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'hover:bg-slate-50 text-slate-600'
                    }
                  `}
                  onClick={() => {
                    onSelectThread(thread.id);
                    if (window.innerWidth < 1024) toggleSidebar();
                  }}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0
                    ${activeThreadId === thread.id ? 'bg-indigo-500' : 'bg-slate-300'}
                  `}>
                    {thread.title.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{thread.title}</p>
                    <p className="text-xs opacity-60 truncate">
                      {thread.messages.length > 0 
                        ? thread.messages[thread.messages.length - 1].text 
                        : 'No messages yet'}
                    </p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteThread(thread.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-2 hover:text-red-500 transition-opacity"
                  >
                    <i className="fa-solid fa-trash-can text-sm"></i>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <i className="fa-solid fa-user text-slate-500 text-sm"></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700 truncate">Guest User</p>
                <p className="text-xs text-slate-400 truncate">Settings • Logout</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
