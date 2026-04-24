import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const CitationList = ({ sources }) => {
  const [expandedSources, setExpandedSources] = useState(new Set());

  const toggleSource = (index) => {
    setExpandedSources(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-4 border-t pt-4 animate-fade-in">
      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <FileText className="w-4 h-4" />
        Sources ({sources.length})
      </h4>
      
      <div className="space-y-2">
        {sources.map((source, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 hover:bg-gray-50 transition-colors duration-200 ease-out"
          >
            <button
              onClick={() => toggleSource(index)}
              className="w-full px-4 py-3 bg-white hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {source.document_name || `Source ${index + 1}`}
                  </div>
                  {source.page && (
                    <div className="text-xs text-gray-500">
                      Page {source.page}
                    </div>
                  )}
                </div>
                {source.score && (
                  <div className="text-xs text-gray-500 flex-shrink-0">
                    {(source.score * 100).toFixed(0)}% match
                  </div>
                )}
              </div>
              {expandedSources.has(index) ? (
                <ChevronUp className="w-4 h-4 text-gray-500 flex-shrink-0 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0 ml-2" />
              )}
            </button>

            {expandedSources.has(index) && (
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {source.content || source.text}
                </p>
                {source.metadata && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="text-xs text-gray-500 space-y-1">
                      {Object.entries(source.metadata).map(([key, value]) => (
                        <div key={key}>
                          <span className="font-medium">{key}:</span> {value}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CitationList;