import React, { useState } from "react";
import '../App.css';

function ImageGenerator() {
    const [prompt, setPrompt] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const generateImage = async () => {
        if (!prompt.trim()) return;

        try {
            setLoading(true);
            setImageUrl("");

            const response = await fetch(
                `http://localhost:8080/generate-image?prompt=${encodeURIComponent(prompt)}`
            );

            const urls = await response.json();

            if (urls && urls.length > 0) {
                setImageUrl(urls[0]);
            }
        } catch (error) {
            console.error("Error generating image : ", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-root ai-hero">
            {/* Header */}
            <div className="ai-header">
                <h1>AI Studio</h1>
            </div>

            {/* Main */}
            <div className="ai-container">
                <h2>Generate images with AI</h2>

                <div className="ai-input-row">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="A serene mountain lake at sunrise..."
                    />
                    <button className="primary-btn" onClick={generateImage} disabled={loading}>
                        {loading ? "Generating..." : " Generate"}
                    </button>

                </div>

                {/* Image Preview */}
                <div className="ai-image-container">
                    {loading && <div className="ai-loader">Generating image...</div>}

                    {!loading && imageUrl && <img src={imageUrl} alt="Generated" />}

                    {!loading && !imageUrl && (
                        <div className="ai-placeholder">Your generated image will appear here</div>
                    )}
                </div>

                {imageUrl && (
                    <button
                        className="primary-btn"
                        onClick={() => {
                            const a = document.createElement("a");
                            a.href = imageUrl;
                            a.download = "ai-image.png";
                            a.click();
                        }}
                    >
                        ⬇️ Download
                    </button>
                )}


            </div>
        </div>
    );
}

export default ImageGenerator;
