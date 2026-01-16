import React, { useState } from 'react';
import './App.css';
import ImageGenerator from './components/ImageGenerator';
import ChatComponent from './components/ChatComponent';
import AiGameComponent from "./components/AiGameComponent";

function App() {
  const [activeTab, setActiveTab] = useState("image-generator");
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className={`App ${theme === "light" ? "light" : ""}`}>
      <div className="top-tabs">
        <div className="tab-left">
          <button
            className={activeTab === "image-generator" ? "active" : ""}
            onClick={() => setActiveTab("image-generator")}
          >
            Image Generator
          </button>

          <button
            className={activeTab === "chat" ? "active" : ""}
            onClick={() => setActiveTab("chat")}
          >
            Ask AI
          </button>
          <button
            className={activeTab === "game" ? "active" : ""}
            onClick={() => setActiveTab("game")}
          >
            AI Game
          </button>
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      <div className="page-container">
        {activeTab === "image-generator" && <ImageGenerator />}
        {activeTab === "chat" && <ChatComponent />}
        {activeTab === "game" && <AiGameComponent />}

      </div>
    </div>
  );
}

export default App;
