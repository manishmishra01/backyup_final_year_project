import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChatPage from './ChatPageSimple';
import DashboardPage from './pages/dashboardpage';
import Signup from './pages/signup';
import Login from './pages/login';
import Homepage from './pages/homepages';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/chat/:id" element={<ChatPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
}

export default App;