import React, { useState, useEffect } from 'react';
import { FileText, Trash2, X, MessageSquare, MoreVertical, ChevronDown } from 'lucide-react';
import { ragService } from '../services/api';

const Sidebar = ({ isOpen, onToggle, onSelectChat }) => {
  const [documents, setDocuments] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedChat, setExpandedChat] = useState(null);
  const [expandedDoc, setExpandedDoc] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadDocuments();
      loadConversations();
    }
  }, [isOpen]);

  /* ================= CHAT HISTORY ================= */
  const loadConversations = () => {
    const stored = JSON.parse(localStorage.getItem('chats') || '[]');
    setConversations(stored);
  };

  const deleteConversation = (id) => {
    const updated = conversations.filter(c => c.id !== id);
    localStorage.setItem('chats', JSON.stringify(updated));
    setConversations(updated);
  };

  /* ================= DOCUMENTS ================= */
  const loadDocuments = async () => {
    try {
      setLoading(true);
      const docs = await ragService.getDocuments();
      // Backend returns a plain array (not {documents: []})
      setDocuments(Array.isArray(docs) ? docs : (docs.documents || []));
    } catch (error) {
      console.error('Failed to load documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (window.confirm('Delete this document?')) {
      await ragService.deleteDocument(docId);
      loadDocuments();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={onToggle}
        />
      )}

      <div className={`fixed lg:static inset-y-0 left-0 z-50 w-80 
        bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white
        border-r border-slate-700/50 transform transition-all duration-300 ease-out
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
      `}>

        <div className="h-full flex flex-col bg-gradient-to-br from-slate-900/80 via-slate-800/30 to-slate-900/80">

          {/* Header */}
          <div className="p-5 border-b border-slate-700/50 flex justify-between items-center backdrop-blur-md bg-slate-900/30">
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Dashboard
              </h2>
              <p className="text-xs text-slate-500 mt-1">Manage your workspace</p>
            </div>
            <button 
              onClick={onToggle} 
              className="lg:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 hover:scale-110"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ================= CHAT HISTORY ================= */}
          <div className="p-4 border-b border-slate-700/50 backdrop-blur-sm">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Chat History</h3>

            <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {conversations.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-xs">No chats yet</p>
                </div>
              ) : (
                conversations.map(chat => (
                  <div
                    key={chat.id}
                    className="group relative"
                    onMouseEnter={() => setExpandedChat(chat.id)}
                    onMouseLeave={() => setExpandedChat(null)}
                  >
                    <div
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 cursor-pointer transition-all duration-200 border border-transparent hover:border-cyan-500/20 group"
                      onClick={() => onSelectChat(chat)}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <MessageSquare className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm text-slate-200 truncate group-hover:text-cyan-300 transition-colors">
                          {chat.title || "New Chat"}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConversation(chat.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all duration-200 ml-2"
                      >
                        <Trash2 className="w-4 h-4 text-red-400 hover:text-red-300" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* ================= DOCUMENTS ================= */}
          <div className="flex-1 overflow-y-auto p-4 backdrop-blur-sm">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Documents</h3>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <div className="animate-spin">
                  <div className="w-8 h-8 border-3 border-slate-700 border-t-cyan-400 rounded-full"></div>
                </div>
                <p className="text-xs text-slate-500">Loading documents...</p>
              </div>
            ) : documents.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs">No documents uploaded</p>
              </div>
            ) : (
              <div className="space-y-2">
                {documents.map(doc => (
                  <div
                    key={doc.id}
                    className="group relative"
                    onMouseEnter={() => setExpandedDoc(doc.id)}
                    onMouseLeave={() => setExpandedDoc(null)}
                  >
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 transition-all duration-200 border border-transparent hover:border-cyan-500/20">
                      <div className="flex gap-3 flex-1 min-w-0">
                        <FileText className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-sm text-slate-200 truncate group-hover:text-cyan-300 transition-colors">
                            {doc.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {doc.size ? `${(doc.size / 1024).toFixed(2)} KB` : 'Document'}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all duration-200 ml-2"
                      >
                        <Trash2 className="w-4 h-4 text-red-400 hover:text-red-300" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-700/50 backdrop-blur-md bg-slate-900/30 space-y-3">
            <button
              onClick={loadDocuments}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:from-slate-700 disabled:to-slate-600 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95 disabled:cursor-not-allowed"
            >
              {loading ? 'Refreshing...' : 'Refresh Docs'}
            </button>
            <p className="text-xs text-slate-600 text-center">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Sidebar;