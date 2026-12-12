import { useState } from "react";
import { loadLinks, randomCode, saveLinks, shortUrlFor } from "../links.js";

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function handleShorten(event) {
    event.preventDefault();
    setError("");
    setShortUrl("");
    setCopied(false);

    const url = longUrl.trim();
    if (!isValidUrl(url)) {
      setError("Please enter a valid URL that starts with http:// or https://");
      return;
    }

    const links = loadLinks();
    let code = shortCode.trim();

    if (code) {
      // Custom short URL
      if (!/^[A-Za-z0-9_-]{3,30}$/.test(code)) {
        setError("Short code must be 3–30 letters, numbers, - or _.");
        return;
      }
      if (links[code] && links[code] !== url) {
        setError(`The short code "${code}" is already taken. Try another one.`);
        return;
      }
    } else {
      // Random short code
      do {
        code = randomCode();
      } while (links[code]);
    }

    links[code] = url;
    saveLinks(links);
    setShortUrl(shortUrlFor(code));
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
    } catch {
      setError("Could not copy. Please copy the link manually.");
    }
  }

  return (
    <section className="card">
      <h1>Link Shrinker</h1>
      <form onSubmit={handleShorten}>
        <label htmlFor="long-url">Long URL:</label>
        <input
          id="long-url"
          type="text"
          placeholder="https://react.dev/learn/reusing-logic-with-custom-hooks"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />

        <label htmlFor="short-code">Enter short code:</label>
        <input
          id="short-code"
          type="text"
          placeholder="react101 (leave empty for a random code)"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
        />

        <button type="submit">Shorten</button>
      </form>

      {error && <p className="error">{error}</p>}

      {shortUrl && (
        <div className="result">
          <h3>Short URL</h3>
          <div className="short-url">
            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
          </div>
          <button type="button" className="copy" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      )}
    </section>
  );
}
