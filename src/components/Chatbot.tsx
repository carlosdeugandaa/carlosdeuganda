// src/components/Chatbot.tsx
"use client";

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FaRobot, FaXmark } from 'react-icons/fa6'; // 👈 Fixed: FaTimes is now FaXmark

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    onError: (err) => {
      console.error("FRONTEND_CHAT_ERROR:", err);
    }
  });

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-[90vw] max-w-sm h-[500px] rounded-lg shadow-2xl flex flex-col border border-black/10 mb-4 overflow-hidden">
          
          {/* Header */}
          <div className="bg-[#1a1a1a] text-[#f7f5f0] p-4 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <FaRobot size={20} className="text-[#c56a4e]" />
              <h3 className="font-serif">Carlos AI</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-xl hover:text-[#c56a4e] transition-colors">
              <FaXmark size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.length === 0 && (
              <div className="text-gray-500 text-center mt-10">
                <FaRobot size={40} className="mx-auto mb-3 text-gray-300" />
                <p>Hi! I'm Carlos's AI assistant.</p>
                <p>Ask me anything about his projects, skills, or pricing.</p>
              </div>
            )}
            
            {error && (
               <div className="bg-red-100 text-red-600 p-2 text-xs rounded border border-red-300 break-words">
                 <strong>Error:</strong> {error.message || String(error)}
               </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-3 rounded-lg ${m.role === 'user' ? 'bg-[#c56a4e] text-white' : 'bg-gray-100 text-[#1a1a1a]'}`}>
                  
                  <div className="prose prose-sm prose-p:my-1 prose-table:border-collapse prose-table:w-full prose-th:border prose-th:border-gray-300 prose-th:p-1 prose-th:bg-gray-200 prose-td:border prose-td:border-gray-300 prose-td:p-1 overflow-x-auto">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {m.content}
                    </ReactMarkdown>
                  </div>

                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-[#1a1a1a] p-3 rounded-lg animate-pulse flex items-center gap-2">
                  <FaRobot size={14} className="text-[#c56a4e]" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-black/10 flex gap-2 shrink-0">
            <input
              value={input || ''}
              onChange={handleInputChange}
              placeholder="Ask a question..."
              className="flex-1 bg-transparent text-sm focus:outline-none"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading} className="text-[#c56a4e] font-bold">
              Send
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button (Floating Action Button) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-[#c56a4e] text-white' : 'bg-[#1a1a1a] text-[#f7f5f0] hover:bg-[#c56a4e] hover:scale-105'
        }`}
        aria-label="Toggle AI Chat"
      >
        {isOpen ? <FaXmark size={24} /> : <FaRobot size={26} />}
      </button>
    </div>
  );
                 }
