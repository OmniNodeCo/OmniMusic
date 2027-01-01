import React, { useState } from "react";

const INVIDIOUS = "https://inv.nadeko.net";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [videoId, setVideoId] = useState(null);
  const [loading, setLoading] = useState(false);

  async function search() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${INVIDIOUS}/api/v1/search?q=${encodeURIComponent(query)}&type=video`);
      const data = await res.json();
      setResults((data || []).slice(0, 20));
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>OmniMusic</h1>
        <div className="search">
          <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && search()} placeholder="Search YouTube..." />
          <button onClick={search}>Search</button>
        </div>
      </header>
      <main>
        <section className="player">
          {videoId ? (
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title="player" allow="autoplay; encrypted-media" allowFullScreen />
          ) : (
            <div className="placeholder">Search and pick a track</div>
          )}
        </section>
        <section className="results">
          {loading && <p>Loading...</p>}
          {results.map((r) => (
            <div key={r.videoId} className="result" onClick={() => setVideoId(r.videoId)}>
              <img src={r.videoThumbnails?.[0]?.url} alt="" />
              <div>
                <div className="title">{r.title}</div>
                <div className="author">{r.author}</div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}