import React, { useState } from "react";
import { Bot, Sparkles, ArrowRight, CornerDownLeft, Loader2 } from "lucide-react";

export default function AIUtility() {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState("");

  const handleAsk = (prompt: string) => {
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    setInput("");
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: `Here is a simulated response to: "${prompt}". In a full implementation, this would stream from a language model.`
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-in slide-in-from-right-4 duration-300">
      
      {/* Intro */}
      {messages.length === 0 && (
        <div className="text-center pb-6 border-b border-slate-100 mb-4 shrink-0">
          <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
            <Bot size={32} className="text-white" />
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-1">Office AI Assistant</h3>
          <p className="text-sm text-slate-500 px-4">I can help you find files, summarize emails, or draft reports.</p>
        </div>
      )}

      {/* Suggested Prompts or Chat History */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-4 flex flex-col">
        {messages.length === 0 ? (
          <>
            <button onClick={() => handleAsk("Summarize my unread emails")} className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 transition-colors group flex items-start gap-3">
              <Sparkles size={16} className="text-indigo-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-700">Summarize my unread emails</h5>
                <p className="text-xs text-slate-500 mt-1">Get a quick digest of what you missed.</p>
              </div>
              <ArrowRight size={14} className="ml-auto text-slate-300 group-hover:text-indigo-400 mt-0.5 transition-transform group-hover:translate-x-1" />
            </button>

            <button onClick={() => handleAsk("Draft a meeting agenda")} className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-100 hover:border-purple-100 transition-colors group flex items-start gap-3">
              <Sparkles size={16} className="text-purple-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-sm font-semibold text-slate-800 group-hover:text-purple-700">Draft a meeting agenda</h5>
                <p className="text-xs text-slate-500 mt-1">Generate a standard agenda template.</p>
              </div>
              <ArrowRight size={14} className="ml-auto text-slate-300 group-hover:text-purple-400 mt-0.5 transition-transform group-hover:translate-x-1" />
            </button>

            <button onClick={() => handleAsk("Find Q3 Financial Report")} className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-100 transition-colors group flex items-start gap-3">
              <Sparkles size={16} className="text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">Find Q3 Financial Report</h5>
                <p className="text-xs text-slate-500 mt-1">Locate the file across all workspaces.</p>
              </div>
              <ArrowRight size={14} className="ml-auto text-slate-300 group-hover:text-emerald-400 mt-0.5 transition-transform group-hover:translate-x-1" />
            </button>
          </>
        ) : (
          <div className="space-y-4 flex-1">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[85%] text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-slate-100 text-slate-500 rounded-tl-none flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="shrink-0 pt-2 border-t border-slate-100 relative">
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && input.trim() && handleAsk(input)}
          placeholder="Ask me anything..."
          className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 shadow-sm transition-all"
        />
        <button 
          onClick={() => input.trim() && handleAsk(input)}
          className="absolute right-2 top-1/2 -translate-y-1/2 mt-1 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {isTyping ? <Loader2 size={14} className="animate-spin" /> : <CornerDownLeft size={14} />}
        </button>
      </div>
    </div>
  );
}
