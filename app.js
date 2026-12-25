(function () {
  "use strict";
  const { icons, colors, defaults, validateBoards } = SignalCore;
  const $ = id => document.getElementById(id);
  const storageKey = "signal-tiles.workspace.v1";
  let boards = defaults(), active = 0, language = "en", voice = true, last = null, editing = null, draft = [], noticeTimer;
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (data) {
      boards = validateBoards(data.boards);
      active = Number.isInteger(data.active) && data.active >= 0 && data.active < boards.length ? data.active : 0;
      language = data.language === "es" ? "es" : "en";
      voice = data.voice !== false;
    }
  } catch (_) {}
  function notice(message) {
    $("notice").textContent = message; $("notice").classList.add("show");
    clearTimeout(noticeTimer); noticeTimer = setTimeout(() => $("notice").classList.remove("show"), 3000);
  }
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify({boards, active, language, voice})); }
    catch (_) { notice("Storage unavailable. Export a backup before closing."); }
  }
  function speak(message) {
    if (!voice) return;
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      notice("Speech is unavailable in this browser."); return;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(message.text);
      utterance.lang = message.lang === "es" ? "es-ES" : "en-US";
      const voices = speechSynthesis.getVoices();
      const matching = voices.filter(v => v.lang.toLowerCase().startsWith(message.lang));
      const chosen = matching.find(v => v.localService) || matching[0];
      if (chosen) utterance.voice = chosen;
      utterance.onerror = e => { if (e.error !== "canceled" && e.error !== "interrupted") notice("Speech could not play. Check browser voice settings."); };
      speechSynthesis.cancel(); speechSynthesis.speak(utterance);
    } catch (_) { notice("Speech could not play in this browser."); }
  }
  function renderBoards() {
    const symbols = ["▦","♡","✦"];
    $("board-list").replaceChildren(...boards.map((board, i) => {
      const button = document.createElement("button"); button.type = "button";
      button.className = "board-choice" + (i === active ? " selected" : "");
      button.setAttribute("aria-pressed", String(i === active));
      const symbol = document.createElement("span"); symbol.className = "board-symbol";
      symbol.setAttribute("aria-hidden","true"); symbol.textContent = symbols[i] || "▦";
      const name = document.createElement("span"); name.textContent = board.name;
      const count = document.createElement("small"); count.textContent = board.tiles.length;
      button.append(symbol,name,count);
      button.onclick = () => { active = i; last = null; persist(); render(); };
      return button;
    }));
  }
  function render() {
    renderBoards();
    const board = boards[active];
    $("board-title").textContent = board.name;
    $("board-description").textContent = board.description;
    $("language").value = language;
    $("sound").setAttribute("aria-pressed", String(voice));
    $("sound").innerHTML = '<span aria-hidden="true">◖))</span> ' + (voice ? "Voice on" : "Voice off");
    $("last-message").textContent = last ? last.text : "Select a tile to begin";
    $("repeat").disabled = !last;
    $("tiles").replaceChildren(...board.tiles.map((tile, i) => {
      const button = document.createElement("button"); button.type = "button";
      button.className = "tile " + tile.color;
      const label = language === "es" ? tile.es || tile.en : tile.en;
      button.setAttribute("aria-label", label);
      const art = document.createElementNS("http://www.w3.org/2000/svg","svg");
      art.setAttribute("viewBox","0 0 80 76"); art.setAttribute("aria-hidden","true");
      art.innerHTML = icons[tile.icon];
      const caption = document.createElement("span"); caption.textContent = label;
      button.append(art,caption);
      button.onclick = () => {
        const spanish = language === "es" && !!tile.frase;
        last = {text: spanish ? tile.frase : tile.phrase, lang: spanish ? "es" : "en"};
        $("last-message").textContent = last.text; $("repeat").disabled = false;
        [...$("tiles").children].forEach((el,j) => el.classList.toggle("chosen", i === j));
        speak(last);
      };
      return button;
    }));
  }
  $("language").onchange = e => { language = e.target.value; last = null; render(); persist(); };
  $("sound").onclick = () => {
    voice = !voice;
    if (!voice && "speechSynthesis" in window) speechSynthesis.cancel();
    persist(); render();
  };
  $("repeat").onclick = () => { if (last) speak(last); };
  $("print").onclick = () => window.print();
  $("export").onclick = () => {
    const blob = new Blob([JSON.stringify({format:"signal-tiles-v1",boards},null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "signal-tiles-boards.json"; a.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  };
  $("import").onclick = () => $("file").click();
  $("file").onchange = async e => {
    const file = e.target.files[0]; e.target.value = "";
    if (!file) return;
    try {
      if (file.size > 1000000) throw new Error("File is too large.");
      const data = JSON.parse(await file.text());
      if (data.format !== "signal-tiles-v1") throw new Error("Choose a Signal Tiles backup.");
      const incoming = validateBoards(data.boards);
      if (boards.length + incoming.length > 30) throw new Error("A workspace can hold up to 30 boards.");
      active = boards.length; boards.push(...incoming); last = null; persist(); render();
      notice("Boards imported");
    } catch (error) { notice("Import failed. " + error.message); }
  };
  function blankTile() {
    return {icon:"talk",color:"mint",en:"",es:"",phrase:"",frase:""};
  }
  function openEditor(isNew) {
    if (isNew && boards.length >= 30) { notice("A workspace can hold up to 30 boards."); return; }
    editing = isNew ? -1 : active;
    const board = isNew ? {name:"",description:"",tiles:[blankTile()]} : boards[active];
    draft = board.tiles.map(t => ({...t}));
    $("editor-title").textContent = isNew ? "New board" : "Edit board";
    $("edit-name").value = board.name; $("edit-description").value = board.description;
    $("delete-board").hidden = isNew || boards.length === 1;
    $("editor-error").hidden = true;
    renderEditor(); $("editor").showModal(); $("edit-name").focus();
  }
  function renderEditor() {
    const container = $("edit-tiles"); container.replaceChildren();
    draft.forEach((tile, i) => {
      const row = document.createElement("div"); row.className = "edit-row";
      function field(label, key, max, required) {
        const wrap = document.createElement("div"), l = document.createElement("label"), input = document.createElement("input");
        input.id = "tile-" + i + "-" + key; l.htmlFor = input.id; l.textContent = label;
        input.value = tile[key]; input.maxLength = max; input.required = required;
        input.oninput = () => { tile[key] = input.value; };
        wrap.append(l,input); row.append(wrap);
      }
      function selectField(label, key, values) {
        const wrap = document.createElement("div"), l = document.createElement("label"), select = document.createElement("select");
        select.id = "tile-" + i + "-" + key; l.htmlFor = select.id; l.textContent = label;
        values.forEach(v => { const option = document.createElement("option"); option.value = v; option.textContent = v; select.append(option); });
        select.value = tile[key]; select.onchange = () => { tile[key] = select.value; };
        wrap.append(l,select); row.append(wrap);
      }
      field("English label", "en", 32, true); field("Spanish label (optional)", "es", 32, false);
      field("English spoken phrase", "phrase", 160, true); field("Spanish phrase (optional)", "frase", 160, false);
      selectField("Picture", "icon", Object.keys(icons)); selectField("Color", "color", colors);
      const actions = document.createElement("div"); actions.className = "row-actions";
      function action(label, fn, disabled) {
        const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.disabled = disabled; b.onclick = () => { fn(); renderEditor(); }; actions.append(b);
      }
      action("↑ Move up", () => { [draft[i-1],draft[i]] = [draft[i],draft[i-1]]; }, i === 0);
      action("↓ Move down", () => { [draft[i+1],draft[i]] = [draft[i],draft[i+1]]; }, i === draft.length - 1);
      action("Remove", () => draft.splice(i,1), draft.length === 1);
      row.append(actions); container.append(row);
    });
    $("add-tile").disabled = draft.length >= 24;
  }
  $("new-board").onclick = () => openEditor(true);
  $("edit").onclick = () => openEditor(false);
  $("close-editor").onclick = () => $("editor").close();
  $("add-tile").onclick = () => { if (draft.length < 24) { draft.push(blankTile()); renderEditor(); } };
  $("delete-board").onclick = () => {
    if (editing < 0 || boards.length < 2 || !window.confirm("Delete this board from this device?")) return;
    boards.splice(editing,1); active = Math.min(editing,boards.length-1); last = null;
    $("editor").close(); persist(); render(); notice("Board deleted");
  };
  $("editor-form").onsubmit = e => {
    e.preventDefault();
    try {
      const board = validateBoards([{name:$("edit-name").value,description:$("edit-description").value,tiles:draft}])[0];
      if (editing === -1) { boards.push(board); active = boards.length - 1; }
      else { boards[editing] = board; active = editing; }
      last = null; $("editor").close(); persist(); render(); notice("Board saved");
    } catch (error) { $("editor-error").textContent = error.message; $("editor-error").hidden = false; }
  };
  render();
})();
