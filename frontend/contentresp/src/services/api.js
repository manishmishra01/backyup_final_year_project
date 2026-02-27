import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

export const ragService = {
  // ==========================================
  // STREAMING QUERY (NEW - PRIMARY METHOD)
  // ==========================================
  // ==========================================
// STREAMING QUERY (FIXED & ROBUST)
// ==========================================
async queryStream(question, onChunk) {
  const response = await fetch(`${API_BASE_URL}/ask/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split("\n\n");
    buffer = events.pop();

    for (const event of events) {
      if (!event.startsWith("data:")) continue;

      const jsonStr = event.replace("data:", "").trim();
      if (!jsonStr) continue;

      const parsed = JSON.parse(jsonStr);

      if (parsed.type === "token") {
        onChunk(parsed.content, false);
      }

      if (parsed.type === "done") {
        onChunk("", true);
      }
    }
  }
},
  // ==========================================
  // NON-STREAMING QUERY (FALLBACK)
  // ==========================================
  async query(question, sessionId = null) {
    try {
      // Try new endpoint first
      try {
        const response = await api.post('/api/query', {
          question,
          session_id: sessionId,
        });
        return response.data;
      } catch (newEndpointError) {
        // Fallback to old endpoint
        console.log('New endpoint not available, using /ask');
        const response = await api.post('/ask', {
          question,
          session_id: sessionId,
        });
        return response.data;
      }
    } catch (error) {
      console.error('Error querying RAG:', error);
      if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
        throw new Error('Unable to connect to backend. Please make sure your FastAPI server is running on port 8000.');
      }
      throw error;
    }
  },

  // ==========================================
  // ORIGINAL METHODS (UNCHANGED)
  // ==========================================

  // Upload documents to the RAG system
  async uploadDocuments(files) {
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading documents:', error);
      throw error;
    }
  },

  // Get chat history
  async getHistory(sessionId) {
    try {
      const response = await api.get(`/history/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching history:', error);
      throw error;
    }
  },

  // Delete a document
  async deleteDocument(documentId) {
    try {
      const response = await api.delete(`/documents/${documentId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  },

  // Get list of uploaded documents
  async getDocuments() {
    try {
      const response = await api.get('/documents');
      return response.data;
    } catch (error) {
      console.error('Error fetching documents:', error);
      throw error;
    }
  },
};

export default api;