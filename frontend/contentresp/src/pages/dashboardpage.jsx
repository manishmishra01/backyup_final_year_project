import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  MessageSquare, 
  Upload, 
  TrendingUp, 
  Clock, 
  HardDrive,
  Zap,
  Award,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  X
} from 'lucide-react';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalDocuments: 0,
    totalChats: 0,
    totalMessages: 0,
    storageUsed: 0,
  });
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [recentChats, setRecentChats] = useState([]);
  const [activityData, setActivityData] = useState([]);

  // Load data on mount and listen for storage changes
  useEffect(() => {
    // Initial load
    loadDashboardData();
    
    // Listen for storage changes when documents are uploaded
    window.addEventListener('storage', loadDashboardData);
    window.addEventListener('documentsUpdated', loadDashboardData);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', loadDashboardData);
      window.removeEventListener('documentsUpdated', loadDashboardData);
    };
  }, []);

  const loadDashboardData = () => {
    try {
      // Load REAL documents from localStorage
      const storedDocuments = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]');
      
      // Load chats from localStorage
      const chats = JSON.parse(localStorage.getItem('chats') || '[]');
      
      setDocuments(storedDocuments);
      setRecentChats(chats.slice(0, 5));

      // Calculate real stats from actual data
      const totalStorage = storedDocuments.reduce((sum, doc) => sum + (doc.size || 0), 0);
      const totalMessages = chats.reduce((sum, chat) => sum + (chat.messages?.length || 0), 0);
      
      setStats({
        totalDocuments: storedDocuments.length,
        totalChats: chats.length,
        totalMessages: totalMessages,
        storageUsed: totalStorage,
      });

      // Generate activity data from real chats
      generateActivityData(chats);

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    }
  };

  const generateActivityData = (chats) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const activity = days.map((day, index) => {
      const dayChats = chats.filter(chat => {
        const chatDate = new Date(chat.updated_at || chat.created_at || Date.now());
        const today = new Date();
        const diffTime = Math.abs(today - chatDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays === (6 - index);
      });
      
      return {
        day: day,
        value: Math.min(80, Math.max(10, dayChats.length * 12)),
        chats: dayChats.length,
      };
    });
    setActivityData(activity);
  };

  const getFileIcon = (name) => {
    if (name.endsWith('.pdf')) return '📄';
    if (name.endsWith('.txt')) return '📃';
    if (name.endsWith('.doc') || name.endsWith('.docx')) return '📋';
    if (name.endsWith('.md')) return '📝';
    if (name.endsWith('.csv') || name.endsWith('.xlsx')) return '📊';
    return '📎';
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <div className="relative px-8 py-12 border-b border-cyan-500/10 backdrop-blur-xl bg-gradient-to-r from-slate-900/50 via-slate-800/50 to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="animate-fadeIn">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-cyan-500/40 transition-all duration-300">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-slate-400 text-sm mt-1">Welcome back! Here's your RAG Assistant overview</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative px-8 py-8">
        <div className="max-w-7xl mx-auto">

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Stat Card 1 - Documents */}
            <div className="group bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 hover:border-cyan-500/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105 animate-fadeIn cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-cyan-500/30 transition-all">
                  <FileText className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-1">Documents</p>
              <p className="text-3xl font-bold text-white mb-2">{stats.totalDocuments}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                Total uploaded
              </p>
            </div>

            {/* Stat Card 2 - Conversations */}
            <div className="group bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 hover:border-blue-500/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105 animate-fadeIn cursor-pointer" style={{ animationDelay: '100ms' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-blue-500/30 transition-all">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-1">Conversations</p>
              <p className="text-3xl font-bold text-white mb-2">{stats.totalChats}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                Active chats
              </p>
            </div>

            {/* Stat Card 3 - Messages */}
            <div className="group bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 hover:border-purple-500/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 animate-fadeIn cursor-pointer" style={{ animationDelay: '200ms' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-purple-500/30 transition-all">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-1">Messages</p>
              <p className="text-3xl font-bold text-white mb-2">{stats.totalMessages}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                Total exchanges
              </p>
            </div>

            {/* Stat Card 4 - Storage */}
            <div className="group bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 hover:border-emerald-500/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 animate-fadeIn cursor-pointer" style={{ animationDelay: '300ms' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-all">
                  <HardDrive className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-1">Storage</p>
              <p className="text-3xl font-bold text-white mb-2">{formatBytes(stats.storageUsed)}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <ArrowDownRight className="w-3 h-3 text-red-400" />
                Used space
              </p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Activity Chart */}
              <div className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 border border-cyan-500/10 hover:border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 animate-fadeIn" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                    Activity Overview
                  </h2>
                  <span className="text-xs text-slate-500 bg-slate-800/50 px-3 py-1 rounded-lg">This Week</span>
                </div>

                <div className="flex items-end justify-around h-48 gap-2">
                  {activityData.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 flex-1 group">
                      <div
                        className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 hover:scale-105 cursor-pointer relative"
                        style={{
                          height: `${(item.value / 80) * 100}%`,
                          animation: 'slideInUp 0.6s ease-out forwards',
                          animationDelay: `${index * 80}ms`,
                          opacity: 0,
                        }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/95 px-2 py-1 rounded text-xs text-white whitespace-nowrap z-10 shadow-lg">
                          {item.chats} chats
                        </div>
                      </div>
                      <span className="text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">{item.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Documents - REAL DATA ONLY */}
              <div className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 border border-cyan-500/10 hover:border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 animate-fadeIn" style={{ animationDelay: '500ms' }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" />
                    Recent Documents ({documents.length})
                  </h2>
                  <a href="/upload" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors duration-200">
                    Upload More →
                  </a>
                </div>

                {documents.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <div className="mb-4">
                      <FileText className="w-12 h-12 mx-auto opacity-30" />
                    </div>
                    <p className="text-sm mb-2">No documents uploaded yet</p>
                    <p className="text-xs text-slate-600 mb-4">Go to Upload section and add documents to see them here</p>
                    <a href="/upload" className="inline-block px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 text-sm rounded-lg transition-all">
                      Start Uploading
                    </a>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {documents.map((doc, index) => (
                      <div
                        key={doc.id || index}
                        className="flex items-center justify-between p-4 bg-slate-800/30 hover:bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 rounded-xl transition-all duration-200 group animate-fadeIn"
                        style={{ animationDelay: `${600 + index * 50}ms` }}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <span className="text-2xl">{getFileIcon(doc.name)}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-white truncate group-hover:text-cyan-300 transition-colors">
                              {doc.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {formatBytes(doc.size || 0)} • {doc.uploadDate || new Date().toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded">Uploaded</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              
              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 border border-cyan-500/10 hover:border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 animate-fadeIn" style={{ animationDelay: '600ms' }}>
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  
                  {/* New Chat */}
                  <a href="/chat" className="flex items-center gap-3 p-4 bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 hover:from-cyan-500/30 hover:to-cyan-600/20 border border-cyan-500/30 hover:border-cyan-500/50 rounded-xl transition-all duration-300 hover:scale-105 group animate-fadeIn" style={{ animationDelay: '700ms' }}>
                    <div className="p-2 rounded-lg bg-cyan-500/20 group-hover:bg-cyan-500/30 transition-all">
                      <MessageSquare className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">New Chat</span>
                    <span className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors">→</span>
                  </a>

                  {/* Upload Document */}
                  <a href="/upload" className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-500/20 to-blue-600/10 hover:from-blue-500/30 hover:to-blue-600/20 border border-blue-500/30 hover:border-blue-500/50 rounded-xl transition-all duration-300 hover:scale-105 group animate-fadeIn" style={{ animationDelay: '750ms' }}>
                    <div className="p-2 rounded-lg bg-blue-500/20 group-hover:bg-blue-500/30 transition-all">
                      <Upload className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors">Upload Doc</span>
                    <span className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors">→</span>
                  </a>

                  {/* Settings */}
                  <a href="#" className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/20 to-purple-600/10 hover:from-purple-500/30 hover:to-purple-600/20 border border-purple-500/30 hover:border-purple-500/50 rounded-xl transition-all duration-300 hover:scale-105 group animate-fadeIn" style={{ animationDelay: '800ms' }}>
                    <div className="p-2 rounded-lg bg-purple-500/20 group-hover:bg-purple-500/30 transition-all">
                      <Award className="w-5 h-5 text-purple-400" />
                    </div>
                    <span className="text-sm font-medium text-white group-hover:text-purple-300 transition-colors">Settings</span>
                    <span className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors">→</span>
                  </a>

                  {/* Help */}
                  <a href="#" className="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-500/20 to-emerald-600/10 hover:from-emerald-500/30 hover:to-emerald-600/20 border border-emerald-500/30 hover:border-emerald-500/50 rounded-xl transition-all duration-300 hover:scale-105 group animate-fadeIn" style={{ animationDelay: '850ms' }}>
                    <div className="p-2 rounded-lg bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-all">
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium text-white group-hover:text-emerald-300 transition-colors">Help & Support</span>
                    <span className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors">→</span>
                  </a>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 border border-cyan-500/10 hover:border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 animate-fadeIn" style={{ animationDelay: '700ms' }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    Recent Chats
                  </h2>
                </div>

                {recentChats.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No chats yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentChats.map((chat, index) => (
                      <a
                        key={chat.id}
                        href={`/chat/${chat.id}`}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-700/30 transition-all duration-200 group animate-fadeIn"
                        style={{ animationDelay: `${800 + index * 50}ms` }}
                      >
                        <MessageSquare className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate group-hover:text-cyan-300 transition-colors">
                            {chat.title || 'New Chat'}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(chat.updated_at || chat.created_at || Date.now()).toLocaleDateString()}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;