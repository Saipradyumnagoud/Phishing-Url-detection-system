import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setMessage("");

    if (!url.trim()) {
      setMessage("⚠️ Please enter a valid URL.");
      return;
    }

    setLoading(true);
    setMessage("🔍 Analyzing the URL... Please wait.");

    try {
      const response = await axios.post("http://127.0.0.1:5000/predict", { url });
      setResult(response.data);
      if (response.data.prediction === "phishing") {
        setMessage("🚨 Warning! This URL appears to be PHISHING.");
      } else {
        setMessage("✅ This URL looks SAFE to visit.");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to analyze the URL. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Phishing URL Detection System</h1>
      <p className="subtitle">
        Enter any website link below to check if it’s safe or a phishing attempt.
      </p>

      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="text"
          value={url}
          placeholder="e.g. https://example.com"
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Detect"}
        </button>
      </form>

      {message && <div className="message-box">{message}</div>}

      {result && (
        <div
          className={`result-box ${
            result.prediction === "phishing" ? "phishing" : "legitimate"
          }`}
        >
          <h2>
            {result.prediction === "phishing"
              ? "🚫 Phishing Detected!"
              : "🛡️ Legitimate Website"}
          </h2>
          {result.probability && (
            <p>
              Confidence Level:{" "}
              <strong>{(result.probability * 100).toFixed(2)}%</strong>
            </p>
          )}
        </div>
      )}

      <footer>
        <p>🧠 Powered by Machine Learning | Built with React + Flask</p>
      </footer>
    </div>
  );
}

export default App;
