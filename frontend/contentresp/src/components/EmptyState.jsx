import React from 'react';
import { MessageSquare, Upload, FileText, Zap } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-8 animate-fade-in">
      <div className="max-w-2xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
          <MessageSquare className="w-8 h-8 text-blue-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Welcome to RAG Chat
        </h2>
        
        <p className="text-gray-600 mb-8">
          Upload your documents and ask questions to get intelligent answers powered by AI.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
              <Upload className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Upload Documents</h3>
            <p className="text-sm text-gray-600">
              Click the paperclip icon to upload PDF, TXT, or Word documents.
            </p>
          </div>

          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Ask Questions</h3>
            <p className="text-sm text-gray-600">
              Type your questions in the chat box and get instant answers.
            </p>
          </div>

          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Get Cited Answers</h3>
            <p className="text-sm text-gray-600">
              Receive accurate answers with sources from your documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;