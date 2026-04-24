import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, X, Upload } from 'lucide-react';

const ChatInput = ({ onSendMessage, onUploadFiles, isLoading }) => {
  const [message, setMessage] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (selectedFiles.length > 0) {
      await onUploadFiles(selectedFiles);
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 rounded-2xl p-5 shadow-2xl hover:border-slate-600/50 transition-all duration-300">
      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2 animate-fadeIn">
          {selectedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 backdrop-blur-md border border-cyan-400/30 text-slate-200 px-3 py-2 rounded-xl text-sm hover:from-cyan-500/25 hover:to-blue-500/25 transition-all duration-200 group"
            >
              <Paperclip className="w-4 h-4 text-cyan-400" />
              <span className="max-w-[200px] truncate">{file.name}</span>
              <button
                onClick={() => removeFile(index)}
                className="ml-1 hover:bg-white/10 rounded-lg p-1 transition-all duration-200 group-hover:text-red-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button
            onClick={handleUpload}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 active:scale-95"
          >
            <Upload className="w-4 h-4" />
            Upload Files
          </button>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex items-end gap-3">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        {/* Attach Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex-shrink-0 p-3 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-all duration-200 hover:scale-110"
          title="Attach files"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your documents..."
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 text-slate-100 placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 resize-none max-h-32 scrollbar-thin transition-all duration-300 disabled:opacity-50"
            rows={1}
            disabled={isLoading}
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className="flex-shrink-0 p-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl disabled:from-slate-700 disabled:to-slate-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 disabled:shadow-none hover:scale-110 active:scale-95 disabled:hover:scale-100"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      {/* Hint Text */}
      <div className="mt-3 text-xs text-slate-500 text-center hover:text-slate-400 transition-colors duration-300">
        Press Enter to send • Shift+Enter for new line
      </div>
    </div>
  );
};

export default ChatInput;