


import React from 'react';
import { User, Copy, Check, Sparkles } from 'lucide-react';

const AnswerCard = ({ message, isUser }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`group flex gap-4 p-6 rounded-2xl transition-all duration-300 ease-out hover:shadow-lg ${
      isUser 
        ? 'bg-gradient-to-br from-cyan-500/25 to-blue-600/25 backdrop-blur-sm border border-cyan-400/40 ml-auto max-w-2xl' 
        : 'bg-gradient-to-br from-slate-800/70 to-slate-700/70 backdrop-blur-md border border-cyan-300/30'
    }`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
        isUser 
          ? 'bg-gradient-to-br from-cyan-500 to-blue-600 order-last' 
          : 'bg-gradient-to-br from-cyan-500 to-blue-600'
      }`}>
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Sparkles className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Message Content */}
            <div className="prose prose-invert max-w-none">
              <p className="text-white/90 whitespace-pre-wrap leading-relaxed text-base break-words">
                {message.content}
              </p>
            </div>
          </div>

          {/* Copy Button */}
          {!isUser && message.content && (
            <button
              onClick={handleCopy}
              className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-2.5 text-cyan-300/70 hover:text-cyan-300 hover:bg-cyan-500/20 rounded-lg transition-all duration-300"
              title="Copy response"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Timestamp */}
        {message.timestamp && (
          <div className="mt-3 text-xs text-cyan-300/50">
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerCard;
