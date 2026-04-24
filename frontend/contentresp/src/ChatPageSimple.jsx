
import React, { useState, useEffect, useRef } from 'react';
import { Menu, Trash2, Plus, Sparkles } from 'lucide-react';
import ChatInput from './components/ChatInput.jsx';
import AnswerCard from './components/AnswereCard.jsx';
import LoadingIndicator from './components/Loadingindicator.jsx';
import EmptyState from './components/EmptyState.jsx';
import Sidebar from './components/Sidebar.jsx';
import { ragService } from './services/api.js';

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // SESSION ID WITH MEMORY
  const [sessionId, setSessionId] = useState(() => {
    const stored = localStorage.getItem('currentSessionId');
    if (stored) return stored;
    
    const newSession = `session-${Date.now()}`;
    localStorage.setItem('currentSessionId', newSession);
    return newSession;
  });
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const messagesEndRef = useRef(null);

  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ================= LOAD HISTORY ON MOUNT ================= */
  useEffect(() => {
    loadConversationHistory();
  }, [sessionId]);

  const loadConversationHistory = async () => {
    try {
      console.log('Loading history for session:', sessionId);
      
      const history = await ragService.getHistory(sessionId);
      
      // Convert backend format to UI format - handle null/undefined
      const loadedMessages = history.messages?.map((msg, index) => ({
        id: `history-${index}-${Date.now()}`,
        content: msg.content,
        isUser: msg.role === 'user',
        timestamp: msg.timestamp,
        sources: [],
      })) || [];
      
      setMessages(loadedMessages);
      console.log(`Loaded ${loadedMessages.length} messages from history`);
    } catch (error) {
      console.warn('No history available, starting fresh:', error.message);
      setMessages([]);
    }
  };

  /* ================= SAVE CHAT TO LOCALSTORAGE ================= */
  useEffect(() => {
    if (messages.length === 0) return;

    const existing = JSON.parse(localStorage.getItem('chats') || '[]');

    const newChat = {
      id: sessionId,
      title: messages.find(m => m.isUser)?.content.slice(0, 40) || "New Chat",
      messages,
      updated_at: new Date().toISOString(),
    };

    const updatedChats = [
      newChat,
      ...existing.filter(c => c.id !== sessionId),
    ];

    localStorage.setItem('chats', JSON.stringify(updatedChats));
  }, [messages, sessionId]);

  /* ================= SELECT CHAT FROM SIDEBAR ================= */
  const handleSelectChat = async (chat) => {
    setSessionId(chat.id);
    localStorage.setItem('currentSessionId', chat.id);
    setMessages(chat.messages || []);
  };

  /* ================= STREAMING WITH MEMORY ================= */
  const handleSendMessage = async (content) => {
    const userMessage = {
      id: Date.now(),
      content,
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const assistantId = Date.now() + 1;
    setMessages(prev => [
      ...prev,
      {
        id: assistantId,
        content: "",
        isUser: false,
        sources: [],
        timestamp: new Date().toISOString(),
      },
    ]);

    try {
      // Use streaming - pass only content and callback
      await ragService.queryStream(content, (token) => {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantId
              ? { ...msg, content: msg.content + token }
              : msg
          )
        );
      });
    } catch (error) {
      console.error("Streaming error:", error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantId
            ? { ...msg, content: "⚠️ Error: " + error.message }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  /* ================= FILE UPLOAD ================= */
  const handleUploadFiles = async (files) => {
    setUploadStatus('uploading');
    try {
      const response = await ragService.uploadDocuments(files);
      setUploadStatus('success');

      setMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          content: `✅ Successfully uploaded ${files.length} document(s)`,
          isUser: false,
          timestamp: new Date().toISOString(),
        },
      ]);

      setTimeout(() => setUploadStatus(null), 3000);
    } catch (error) {
      setUploadStatus('error');
      console.error('Upload error:', error);
      
      setMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          content: `❌ Upload failed: ${error.message}`,
          isUser: false,
          timestamp: new Date().toISOString(),
        },
      ]);
      
      setTimeout(() => setUploadStatus(null), 3000);
    }
  };

  /* ================= CLEAR CHAT (WITH BACKEND) ================= */
  const handleClearChat = async () => {
    if (window.confirm('Clear chat history? This will also clear memory in the backend.')) {
      try {
        // Clear backend memory
        await ragService.clearHistory(sessionId);
        
        // Clear UI
        setMessages([]);
        
        console.log('Chat and memory cleared');
      } catch (error) {
        console.error('Failed to clear history:', error);
        // Still clear UI even if backend fails
        setMessages([]);
      }
    }
  };

  /* ================= NEW CONVERSATION ================= */
  const handleNewConversation = () => {
    const newSession = `session-${Date.now()}`;
    setSessionId(newSession);
    localStorage.setItem('currentSessionId', newSession);
    setMessages([]);
    console.log('Started new conversation:', newSession);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onSelectChat={handleSelectChat}
      />

      <div className="flex-1 flex flex-col min-w-0">

        {/* HEADER */}
        <header className="bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-xl border-b border-cyan-400/20 px-6 py-4 flex justify-between items-center shadow-2xl">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-cyan-500/20 rounded-xl transition-all text-white hover:text-cyan-300"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  RAG Assistant
                </h1>
                <p className="text-xs text-cyan-300/50">Powered by AI</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Upload Status */}
            {uploadStatus && (
              <div className={`px-4 py-2 rounded-xl text-sm font-medium ${
                uploadStatus === 'success' 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : uploadStatus === 'error'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}>
                {uploadStatus === 'success' ? '✅ Uploaded!' :
                 uploadStatus === 'error' ? '❌ Failed' :
                 '⏳ Uploading...'}
              </div>
            )}
            
            {/* New Chat Button */}
            {messages.length > 0 && (
              <>
                <button
                  onClick={handleNewConversation}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  New Chat
                </button>
                
                <button
                  onClick={handleClearChat}
                  className="p-2 text-red-400 hover:bg-red-500/20 rounded-xl transition-all"
                  title="Clear chat"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </header>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-6 py-6 bg-gradient-to-b from-slate-950 to-slate-900">
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.map(msg => (
                <AnswerCard
                  key={msg.id}
                  message={msg}
                  isUser={msg.isUser}
                />
              ))}

              {isLoading && <LoadingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* INPUT */}
        <div className="max-w-4xl mx-auto w-full px-6 pb-6 bg-gradient-to-t from-slate-900/90 to-transparent">
          <ChatInput
            onSendMessage={handleSendMessage}
            onUploadFiles={handleUploadFiles}
            isLoading={isLoading}
          />
        </div>

      </div>
    </div>
  );
};

export default ChatPage;


