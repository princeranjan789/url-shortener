import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [expiry, setExpiry] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!url) {
      alert("Please enter a valid URL");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/url/shorten",
        {
          originalUrl: url,
          expiryMinutes: expiry
        }
      );

      setShortUrl(response.data.shortUrl);
      setLoading(false);

    } catch (error) {
      setLoading(false);
      alert("Something went wrong!");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🚀 Mini URL Shortener</h1>

        <input
          type="text"
          placeholder="Enter long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <input
          type="number"
          placeholder="Expiry (minutes optional)"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Generating..." : "Generate Short URL"}
        </button>

        {shortUrl && (
          <div className="result">
            <p>{shortUrl}</p>
            <button className="copy-btn" onClick={copyToClipboard}>
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;