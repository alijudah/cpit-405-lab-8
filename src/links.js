// Saves short codes in localStorage so the short links keep working after a refresh.
const STORAGE_KEY = "link-shrinker-links";

export function loadLinks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export function randomCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// The short link points back to this app: .../#/r/<code>
export function shortUrlFor(code) {
  const base = window.location.href.split("#")[0];
  return `${base}#/r/${code}`;
}
