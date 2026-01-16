import React, { useState } from "react";

function AiGameComponent() {
  const [gameLog, setGameLog] = useState([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("ask"); // ask | guess
  const [loading, setLoading] = useState(false);
  const [roundOver, setRoundOver] = useState(false);

  const appendLog = (text, type = "system") => {
    setGameLog((prev) => [...prev, { text, type }]);
  };

  // ---------------- START GAME ----------------

  const startGame = async () => {
    setGameLog([]);
    setRoundOver(false);
    setLoading(true);

    const res = await fetch("http://localhost:8080/game/start");
    const text = await res.text();

    appendLog(text, "system");
    setLoading(false);
  };

  // ---------------- NEXT ROUND ----------------

const nextRound = async () => {
  setGameLog([]);         //clear previous object questions from FE
  setRoundOver(false);
  setLoading(true);

  const res = await fetch("http://localhost:8080/game/next");
  const text = await res.text();

  appendLog(text, "system");
  setLoading(false);
};


  // ---------------- SUBMIT ASK / GUESS ----------------

  const submit = async () => {
    if (!input.trim() || loading || roundOver) return;

    appendLog(input, "user");
    setLoading(true);

    const endpoint =
      mode === "ask"
        ? `http://localhost:8080/game/ask?question=${encodeURIComponent(input)}`
        : `http://localhost:8080/game/guess?object=${encodeURIComponent(input)}`;

    const res = await fetch(endpoint);
    const text = await res.text();

    appendLog(text, "ai");

    // Detect round end
    if (
      text.includes("You won") ||
      text.includes("You lost") ||
      text.includes("Answer was")
    ) {
      setRoundOver(true);
    }

    setInput("");
    setLoading(false);
  };

  // ---------------- UI ----------------

  return (
    <div className="game-root">
      {/* Header */}
      <div className="game-header">
        <div className="game-title">
          <span className="tile green">G</span>
          <span className="tile dark">U</span>
          <span className="tile dark">E</span>
          <span className="tile dark">S</span>
          <span className="tile yellow">S</span>
        </div>

        <div className="game-actions">
          <button className="primary-btn" onClick={startGame}>
            🎮 Start Game
          </button>

          {roundOver && (
            <button className="primary-btn" onClick={nextRound}>
              ▶️ Next Round
            </button>
          )}
        </div>
      </div>

      {/* Game board */}
      <div className="game-board">
        {gameLog.length === 0 && (
          <div className="game-empty">
            Start the game and guess the secret object!
          </div>
        )}

        {gameLog.map((item, i) => (
          <div key={i} className={`game-msg ${item.type}`}>
            {item.text}
          </div>
        ))}

        {loading && <div className="game-msg ai">Thinking…</div>}
      </div>

      {/* Controls */}
      <div className="game-controls">
        <div className="mode-toggle">
          <button
            className={mode === "ask" ? "active" : ""}
            onClick={() => setMode("ask")}
            disabled={loading || roundOver}
          >
            Ask
          </button>
          <button
            className={mode === "guess" ? "active" : ""}
            onClick={() => setMode("guess")}
            disabled={loading || roundOver}
          >
            Guess
          </button>
        </div>

        <div className="game-input-row">
          <input
            value={input}
            disabled={loading || roundOver}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === "ask"
                ? "Ask a yes/no question…"
                : "Guess the object…"
            }
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />

          <button
            className="primary-btn"
            onClick={submit}
            disabled={loading || roundOver}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default AiGameComponent;
