// src/components/Chatbot.tsx
"use client";

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    // 👇 This prints errors to the browser console (F12 on PC)
    onError: (err) => {
      console.error("FRONTEND_CHAT_ERROR:", err);
    }
  });

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-80 h-96 rounded-lg shadow-2xl flex flex-col border border-black/10 mb-4 overflow-hidden">
          {/* Header */}
          <div className="bg-[#1a1a1a] text-[#f7f5f0] p-4 flex justify-between items-center">
            <h3 className="font-serif">Ask about Carlos</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl">✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.length === 0 && (
              <p className="text-gray-500 text-sm text-center mt-10">
                Hi! Ask me anything about Carlos's projects or skills.
              </p>
            )}
            
                        {/* Display Error if it happens */}
            {error && (
               <div className="bg-red-100 text-red-600 p-2 text-xs rounded border border-red-300 break-words">
                 <strong>Error:</strong> {error.message || String(error)}
               </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm ${m.role === 'user' ? 'bg-[#c56a4e] text-white' : 'bg-gray-100 text-[#1a1a1a]'}`}>
                  {/* 👇 In AI SDK v4, the text is just in m.content */}
                  {m.content}
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-[#1a1a1a] p-3 rounded-lg text-sm animate-pulse">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-black/10 flex gap-2">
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

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#1a1a1a] text-[#f7f5f0] w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-[#c56a4e] transition-colors"
        aria-label="Toggle AI Chat"
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </div>
  );
            }
