'use client';

import { sendMessage } from '@/utils/actions/chat.action';
import { useMutation } from '@tanstack/react-query';
import React, { useRef, useEffect,useState } from 'react';

// Mock data structure to show how messages should look
const mockMessages = [
  { id: 1, role: 'user', content: 'Can you optimize my Next.js server actions?' },
  { id: 2, role: 'model', content: 'Absolutely! We should start by ensuring your actions handle streaming responses and state mapping on the client side properly.' }
];

export default function ChatComponent() {
  const messagesEndRef = useRef(null);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const {mutate,isLoading} = useMutation({
    mutationFn: async (message) => sendMessage(message),
    onSuccess: (response) => {
      console.log('AI Response:', response);
      setMessages(prev => [...prev, { id: Date.now(), role: 'model', content: response }]);
    },
    onError: (error) => {
      console.error('Error sending message:', error);
    }
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
         setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: text }]);
    mutate(text);
    setText('');
  }

  return (
    <div className='mx-auto flex h-[calc(100vh-6rem)] w-full max-w-4xl flex-col bg-base-100 font-sans antialiased dark:bg-zinc-950'>
      
      {/* 1. MESSAGE HISTORY AREA */}
      <div className='flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800'>
        {messages.length === 0 ? (
          <div className='flex h-full flex-col items-center justify-center text-center p-8'>
            <h2 className='text-2xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-200'>What can I help with today?</h2>
            <p className='mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm'>Ask a question, analyze data, or start brainstorming.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex w-full max-w-3xl gap-4 mx-auto ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {/* Model Avatar */}
              {msg.role !== 'user' && (
                <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50">
                  ✦
                </div>
              )}

              {/* Message Bubble */}
              <div className={`leading-relaxed text-sm p-4 rounded-2xl shadow-sm max-w-[85%] transition-all
                ${msg.role === 'user' 
                  ? 'bg-zinc-900 text-zinc-50 rounded-br-none dark:bg-zinc-100 dark:text-zinc-900' 
                  : 'bg-zinc-50 text-zinc-900 rounded-bl-none border border-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-800'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 2. PREMIUM INPUT BAR */}
      <div className='p-4 bg-gradient-to-t from-base-100 via-base-100/90 to-transparent dark:from-zinc-950'>
        <form onSubmit={handleSubmit} className='relative mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-2 shadow-md focus-within:ring-1 focus-within:ring-zinc-400 focus-within:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:ring-zinc-700 dark:focus-within:border-zinc-700 transition-all'>
          
          {/* Text Area replacing the rigid text input */}
          <textarea 
            value={text} 
            onChange={(e) => setText(e.target.value)}
            rows={1}
            placeholder='Message Gemini...' 
            className='w-full min-h-[44px] max-h-48 resize-none bg-transparent px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder-zinc-500'
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />

          {/* Action Bar inside the container */}
          <div className='flex items-center justify-between border-t border-zinc-100 pt-2 px-2 dark:border-zinc-800/60'>
            {/* Left side utility buttons */}
            <div className='flex gap-1'>
              <button type="button" className='p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors' title="Attach files">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21.243 2.757a3.75 3.75 0 00-5.303 0L3.54 15.152a5.25 5.25 0 007.424 7.424l10.939-10.94a3.75 3.75 0 10-5.303-5.303L6.593 16.336a1.5 1.5 0 002.122 2.122l7.104-7.103" /></svg>
              </button>
            </div>

            {/* Right side submit button */}
            <button 
              type='submit' 
              disabled={!text?.trim() || isLoading}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all
                ${text?.trim() 
                  ? 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200' 
                  : 'bg-zinc-100 text-zinc-300 dark:bg-zinc-800 dark:text-zinc-600'
                }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" /></svg>
            </button>
          </div>
        </form>
        <p className='mt-2 text-center text-xs text-zinc-400 dark:text-zinc-600'>Gemini can make mistakes. Consider checking important information.</p>
      </div>

    </div>
  );
}