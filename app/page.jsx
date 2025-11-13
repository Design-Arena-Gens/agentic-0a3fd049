"use client";

import { useState } from 'react';

export default function HomePage() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  async function handleGenerate(e) {
    e.preventDefault();
    setError('');
    setResults([]);
    const q = topic.trim();
    if (!q) {
      setError('Please enter a topic.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/generate?topic=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Failed to generate');
      const data = await res.json();
      setResults(data.techniques || []);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="card">
        <h1>Simple Techniques Generator</h1>
        <p className="muted">
          Quickly generate simple, practical techniques tailored to any topic.
        </p>
        <form onSubmit={handleGenerate} className="form">
          <label htmlFor="topic">Topic</label>
          <input
            id="topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., debugging, focus, meetings, TypeScript, marketing"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Generating?' : 'Generate techniques'}
          </button>
        </form>
        {error && <div className="error">{error}</div>}
      </section>

      {results.length > 0 && (
        <section className="card">
          <h2>Results</h2>
          <ol className="list">
            {results.map((t, i) => (
              <li key={i}>
                <span className="index">{i + 1}.</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <footer className="footer">
        <span>
          Built for speed and practicality. No signups, no tracking.
        </span>
      </footer>
    </main>
  );
}
