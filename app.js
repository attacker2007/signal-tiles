(function () {
  "use strict";
  const { normalize, contrast, improve } = ContrastCore;
  const $ = id => document.getElementById(id);
  const presets = [
    ["Plum and lemon", "#342456", "#F5D86E"],
    ["Ocean and mist", "#123D53", "#D8F2F1"],
    ["Rose and cream", "#853451", "#FFF1DF"],
    ["Ink and lilac", "#27223D", "#D9CBFF"],
    ["Moss and peach", "#3E5835", "#FFD9BD"],
    ["Sky at dusk", "#787EA8", "#B9C9F2"]
  ];
  const key = "contrast-canvas.collection.v1";
  let pair = { fg: presets[0][1], bg: presets[0][2] }, saved = [], timer;
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(data)) saved = data.filter(p => p && normalize(p.fg) && normalize(p.bg)).map(p => ({fg:normalize(p.fg), bg:normalize(p.bg)}));
  } catch (_) {}
  function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => $("toast").classList.remove("show"), 2600);
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify(saved)); }
    catch (_) { toast("Storage unavailable. Collection will last this session."); }
  }
  function setPair(fg, bg) {
    pair = { fg: normalize(fg), bg: normalize(bg) };
    for (const side of ["fg", "bg"]) {
      $(side + "-hex").value = pair[side];
      $(side + "-hex").removeAttribute("aria-invalid");
      $(side + "-picker").value = pair[side];
    }
    renderPreview();
  }
  function renderPreview() {
    const ratio = contrast(pair.fg, pair.bg);
    $("preview").style.color = pair.fg;
    $("preview").style.backgroundColor = pair.bg;
    $("ratio").textContent = ratio.toFixed(2) + ":1";
    $("score-label").textContent = ratio >= 7 ? "AAA · Excellent" : ratio >= 4.5 ? "AA · Good" : ratio >= 3 ? "Large text only" : "Low contrast";
    $("score-label").classList.toggle("warn", ratio < 4.5);
    const checks = [["AA normal text", 4.5], ["AA large text", 3], ["AAA normal text", 7], ["AAA large text", 4.5]];
    $("checks").replaceChildren(...checks.map(([label, min]) => {
      const el = document.createElement("div"), icon = document.createElement("span");
      const pass = ratio >= min;
      el.className = "check " + (pass ? "pass" : "fail");
      icon.className = "check-icon"; icon.textContent = pass ? "✓" : "×";
      icon.setAttribute("aria-label", pass ? "Pass" : "Fail");
      el.append(icon, document.createTextNode(label));
      return el;
    }));
    $("fix").disabled = ratio >= 4.5;
    $("fix").textContent = ratio >= 4.5 ? "✓ AA ready" : "✦ Improve";
  }
  function renderSaved() {
    $("nav-count").textContent = saved.length;
    $("export").disabled = !saved.length;
    const list = $("saved-list");
    list.replaceChildren();
    if (!saved.length) {
      const empty = document.createElement("p");
      empty.className = "saved-empty";
      empty.textContent = "Your collection is empty. Save a color pair from the lab to keep it here.";
      list.append(empty); return;
    }
    const grid = document.createElement("div"); grid.className = "saved-grid";
    saved.forEach((p, index) => {
      const card = document.createElement("article"); card.className = "saved-card";
      const swatch = document.createElement("div"); swatch.className = "saved-swatch";
      swatch.style.color = p.fg; swatch.style.backgroundColor = p.bg; swatch.textContent = "Aa";
      const info = document.createElement("div"); info.className = "saved-info";
      const desc = document.createElement("div"), title = document.createElement("strong"), sub = document.createElement("small");
      title.textContent = contrast(p.fg, p.bg).toFixed(2) + ":1";
      sub.textContent = p.fg + " / " + p.bg;
      desc.append(title, sub);
      const actions = document.createElement("div"); actions.className = "saved-actions";
      const load = document.createElement("button"); load.textContent = "Load";
      load.onclick = () => { setPair(p.fg, p.bg); location.hash = "lab"; toast("Pair loaded"); };
      const remove = document.createElement("button"); remove.className = "remove"; remove.textContent = "×";
      remove.setAttribute("aria-label", "Remove color pair " + (index + 1));
      remove.onclick = () => { saved.splice(index, 1); persist(); renderSaved(); toast("Pair removed"); };
      actions.append(load, remove); info.append(desc, actions); card.append(swatch, info); grid.append(card);
    });
    list.append(grid);
  }
  for (const side of ["fg", "bg"]) {
    $(side + "-picker").addEventListener("input", e => setPair(side === "fg" ? e.target.value : pair.fg, side === "bg" ? e.target.value : pair.bg));
    const input = $(side + "-hex");
    input.addEventListener("input", () => {
      const value = normalize(input.value);
      input.setAttribute("aria-invalid", String(!value));
      if (value && /^#?[\da-f]{6}$/i.test(input.value.trim())) {
        pair[side] = value; $(side + "-picker").value = value; renderPreview();
      }
    });
    input.addEventListener("change", () => {
      const value = normalize(input.value);
      if (value) { pair[side] = value; renderPreview(); }
      input.value = pair[side]; input.removeAttribute("aria-invalid");
      $(side + "-picker").value = pair[side];
    });
  }
  presets.forEach(([name, fg, bg]) => {
    const button = document.createElement("button"); button.className = "preset"; button.type = "button";
    button.title = name; button.setAttribute("aria-label", name);
    for (const color of [fg, bg]) { const swatch = document.createElement("i"); swatch.style.background = color; button.append(swatch); }
    button.onclick = () => { setPair(fg, bg); toast(name + " applied"); };
    $("presets").append(button);
  });
  $("swap").onclick = () => setPair(pair.bg, pair.fg);
  $("fix").onclick = () => {
    if (contrast(pair.fg, pair.bg) >= 4.5) return;
    setPair(improve(pair.fg, pair.bg), pair.bg); toast("Text color adjusted to AA contrast");
  };
  $("save").onclick = () => {
    if (saved.some(p => p.fg === pair.fg && p.bg === pair.bg)) { toast("This pair is already saved"); return; }
    saved.push({ ...pair }); persist(); renderSaved(); toast("Color pair saved");
  };
  $("export").onclick = () => {
    if (!saved.length) return;
    const css = ":root {\n" + saved.map((p, i) => "  --pair-" + (i + 1) + "-text: " + p.fg + ";\n  --pair-" + (i + 1) + "-background: " + p.bg + ";").join("\n") + "\n}\n";
    const url = URL.createObjectURL(new Blob([css], { type: "text/css" }));
    const a = document.createElement("a"); a.href = url; a.download = "contrast-canvas-palette.css"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  function updateNav() {
    document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.hash === (location.hash === "#collection" ? "#collection" : "#lab")));
  }
  window.addEventListener("hashchange", updateNav);
  setPair(pair.fg, pair.bg); renderSaved(); updateNav();
})();
