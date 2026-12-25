(function (root) {
  "use strict";
  function normalize(hex) {
    const s = String(hex).trim().replace(/^#/, "");
    if (/^[\da-f]{3}$/i.test(s)) return "#" + [...s].map(c => c + c).join("").toUpperCase();
    return /^[\da-f]{6}$/i.test(s) ? "#" + s.toUpperCase() : null;
  }
  function rgb(hex) {
    const h = normalize(hex);
    if (!h) throw new Error("Invalid hex color");
    return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  }
  function luminance(hex) {
    const c = rgb(hex).map(v => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function toHex(values) {
    return "#" + values.map(v => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  // Search blends toward black and white, retaining the closest passing text color.
  function improve(fg, bg, target = 4.5) {
    if (contrast(fg, bg) >= target) return normalize(fg);
    const original = rgb(fg);
    let best = null, distance = Infinity;
    for (const end of [0, 255]) {
      for (let i = 1; i <= 255; i++) {
        const candidate = original.map(v => v + (end - v) * i / 255);
        const hex = toHex(candidate);
        if (contrast(hex, bg) < target) continue;
        const d = rgb(hex).reduce((sum, v, j) => sum + (v - original[j]) ** 2, 0);
        if (d < distance) { best = hex; distance = d; }
        break;
      }
    }
    return best || (contrast("#000000", bg) > contrast("#FFFFFF", bg) ? "#000000" : "#FFFFFF");
  }
  const api = { normalize, rgb, luminance, contrast, improve };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ContrastCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
