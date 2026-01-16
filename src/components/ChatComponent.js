import React, { useState, useRef, useEffect } from "react";

function ChatComponent() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const askAI = async () => {
    if (!prompt.trim()) return;

    const userMessage = { role: "user", text: prompt };
    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:8080/ask-ai?prompt=${encodeURIComponent(prompt)}`
      );
      const data = await response.text();

      const aiMessage = { role: "ai", text: data };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-root">
      <div className="chat-header">
        <h2>Ask AI</h2>
        {messages.length > 0 && (
          <button className="primary-btn" onClick={clearChat}>
            Clear
          </button>
        )}
      </div>

      {/* Chat Messages */}
      <div className="chat-window">
        {messages.length === 0 && (
          <div className="chat-empty">
            Start a conversation with the AI
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${
              msg.role === "user" ? "user" : "ai"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble ai chat-loading">
            Thinking…
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <form
        className="chat-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          askAI();
        }}
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask something..."
        />
        <button className="primary-btn" type="submit" disabled={loading}>
          Ask
        </button>
      </form>
    </div>
  );
}

export default ChatComponent;
