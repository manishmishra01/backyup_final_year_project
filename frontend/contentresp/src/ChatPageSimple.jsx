import React, { useState, useEffect, useRef } from 'react';
import { Menu, Trash2 } from 'lucide-react';
import ChatInput from './components/ChatInput.jsx';
import AnswerCard from './components/AnswereCard.jsx';
import LoadingIndicator from './components/Loadingindicator.jsx';
import EmptyState from './components/EmptyState.jsx';
import Sidebar from './components/Sidebar.jsx';
import { ragService } from './services/api.js';

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}`);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ================= STREAMING FIX HERE ================= */
  const handleSendMessage = async (content) => {
    const userMessage = {
      id: Date.now(),
      content,
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    // 1️⃣ Add user message
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // 2️⃣ Create EMPTY assistant message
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
      // 3️⃣ STREAM TOKENS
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
            ? { ...msg, content: "⚠️ Error generating response." }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };
  /* ===================================================== */

  const handleUploadFiles = async (files) => {
    setUploadStatus('uploading');
    try {
      await ragService.uploadDocuments(files);
      setUploadStatus('success');

      setMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          content: `Successfully uploaded ${files.length} document(s).`,
          isUser: false,
          timestamp: new Date().toISOString(),
        },
      ]);

      setTimeout(() => setUploadStatus(null), 3000);
    } catch (error) {
      setUploadStatus('error');
      setTimeout(() => setUploadStatus(null), 3000);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear chat history?')) {
      setMessages([]);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b px-4 py-3 flex justify-between">
          <h1 className="text-xl font-bold">RAG Assistant</h1>
          {messages.length > 0 && (
            <button onClick={handleClearChat}>
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="max-w-4xl mx-auto">
              {messages.map(msg => (
                <AnswerCard key={msg.id} message={msg} isUser={msg.isUser} />
              ))}
              {isLoading && <LoadingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="max-w-4xl mx-auto w-full">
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
