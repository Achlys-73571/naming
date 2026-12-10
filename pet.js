(function(){
  const pet = document.getElementById("pet"); if (!pet) return;
  const sayEl = document.getElementById("petSay"), PEEK = 22;
  const WAKE = ["啊…！","我、我沒有偷懶…","…有、有事嗎","對、對不起","…嗯？","別、別嚇我…"];
  const CHAT = ["…我在看字","這個…我認得","…嗯","不要突然叫我…","字…有點多","…我會慢慢看","格子襯衫…綠豆糕？","背影…","想不起來下一句。","在？再…？","ㄣ…ㄥ…","床前明月光…","春眠不覺曉…","白日依山盡…","鋤禾日當午…","先帝創業未半而中道崩殂…","再接再厲？再接再勵？","一籌莫展？一愁莫展？"];
  const WAKE_OT = ["…看不懂","這、這是字嗎…？","我、我沒讀過書…","咦…？？","…不會","對不起，我不懂…"];
  const CHAT_OT = ["…完全不認得","這個…是什麼…","我沒上過學…","（縮）…","不要考我…","…想回家了"];
  const WAKE_EN = ["啊…！","…這個我認得一點","筆…借你","…ABC…？"];
  const CHAT_EN = ["…我只會一點點","這支筆…比較快","名字…好像不錯","…嗯"];
  const pick = a => a[Math.floor(Math.random()*a.length)];
  const cSel = document.getElementById("country");
  const langOf = () => { const c = cSel ? cSel.value : "tw"; return ["tw","cn","hk"].includes(c) ? "zh" : c === "en" ? "en" : "ot"; };
  let lang = langOf();
  function applyLang(react){
    const nl = langOf(); if (nl === lang && !react) return;
    const was = lang; lang = nl;
    pet.classList.remove("lang-zh","lang-en","lang-ot"); pet.classList.add("lang-" + nl);
    if (nl !== was && pet.classList.contains("awake") && isOpen()) {
      if (nl === "ot") { puzzle(); say(pick(WAKE_OT)); talk(1200); }
      else say(nl === "en" ? "…換筆了" : "…是中文，太好了");
    }
  }
  function puzzle(){ pet.classList.remove("puzzled"); void pet.offsetWidth; pet.classList.add("puzzled"); setTimeout(() => pet.classList.remove("puzzled"), 2800); }
  const wakeLines = () => lang === "ot" ? WAKE_OT : lang === "en" ? WAKE_EN : WAKE;
  const chatLines = () => lang === "ot" ? CHAT_OT : lang === "en" ? CHAT_EN : CHAT;
  let sx = 0, sy = 0, ox = 0, oy = 0, px = 0, py = 0, dock = "r", moved = false, idleT, sayT, stT, talkT;
  const vw = () => document.documentElement.clientWidth, vh = () => document.documentElement.clientHeight;
  const PW = () => pet.offsetWidth, PH = () => pet.offsetHeight;
  function place(){ pet.style.left = px + "px"; pet.style.top = py + "px"; }
  function applyDock(){
    pet.classList.toggle("closed", !!dock); pet.classList.toggle("dock-l", dock === "l"); pet.classList.toggle("dock-r", dock === "r");
    py = Math.max(0, Math.min(py, vh() - PH()));
    px = dock === "r" ? vw() - PW() : dock === "l" ? 0 : Math.max(0, Math.min(px, vw() - PW()));
    place(); if (dock) { sleep(); sayEl.classList.remove("on"); }
  }
  const setDock = d => { dock = d; applyDock(); };
  function openFromDock(){ const side = dock; dock = ""; pet.classList.remove("closed", "dock-l", "dock-r"); px = side === "l" ? 0 : vw() - PW(); place(); }
  const isOpen = () => !pet.classList.contains("closed");
  function say(t, ms){
    clearTimeout(sayT); sayEl.textContent = t; sayEl.classList.add("on"); pet.classList.remove("qshow");
    if (/[?？]/.test(t)) { void pet.offsetWidth; pet.classList.add("qshow"); }
    sayT = setTimeout(() => { sayEl.classList.remove("on"); pet.classList.remove("qshow"); }, ms || 2800);
  }
  function talk(ms){ pet.classList.add("talk"); clearTimeout(talkT); talkT = setTimeout(() => pet.classList.remove("talk"), ms); }
  function sleep(){
    clearTimeout(idleT); clearTimeout(stT); clearTimeout(talkT);
    pet.classList.remove("awake","startle","talk","yawn","poke","dizzy","petted","puzzled","qshow"); pet.classList.add("sleep");
  }
  function idle(){
    clearTimeout(idleT);
    idleT = setTimeout(() => {
      if (doodling) return;
      pet.classList.add("yawn"); say("…好睏", 2200);
      idleT = setTimeout(() => { sleep(); sayEl.classList.remove("on"); }, 2200);
    }, 22000);
  }
  function wake(){
    if (pet.classList.contains("sleep")) {
      pet.classList.remove("sleep"); pet.classList.add("awake","startle"); say(pick(wakeLines())); talk(1500); if (lang === "ot") puzzle();
      clearTimeout(stT); stT = setTimeout(() => pet.classList.remove("startle"), 520);
    } else {
      pet.classList.remove("yawn","poke"); void pet.offsetWidth; pet.classList.add("poke"); say(window.petMemory ? window.petMemory(pick(chatLines())) : pick(chatLines())); talk(1100); if (lang === "ot") puzzle();
      clearTimeout(stT); stT = setTimeout(() => pet.classList.remove("poke"), 340);
    }
    idle();
  }
  /* 夜燈 */
  const LAMP_KEY = "huazi-lamp", DIZL = ["…一下亮一下暗…暈…","…眼、眼睛花了…","…燈、燈在閃…"];
  let lampOn = true, togs = [];
  try { lampOn = localStorage.getItem(LAMP_KEY) !== "0"; } catch {}
  const paintLamp = () => pet.classList.toggle("lamp-on", lampOn);
  function noteToggle(){
    const t = performance.now(); togs.push(t); togs = togs.filter(v => t - v < 2400);
    if (togs.length >= 4 && isOpen()) { togs = []; dizzy(DIZL); return true; }
    return false;
  }
  function toggleLamp(){
    lampOn = !lampOn; try { localStorage.setItem(LAMP_KEY, lampOn ? "1" : "0"); } catch {}
    paintLamp();
    if (!noteToggle() && pet.classList.contains("awake")) { say(lampOn ? "…亮亮的" : "…好暗", 1800); talk(600); }
  }
  new MutationObserver(() => noteToggle()).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
  /* 狂晃會暈 */
  const DIZ = ["…暈…","…嗚…轉、轉圈圈…","…想、想吐…","…桌、桌子在動…"];
  let dizT, dizSayT = 0, lastDir = 0, extremeX = 0, flips = [];
  function dizzy(lines){
    if (pet.classList.contains("sleep")) { pet.classList.remove("sleep"); pet.classList.add("awake"); }
    pet.classList.remove("startle","yawn","poke","petted"); pet.classList.add("dizzy"); clearTimeout(idleT);
    const t = performance.now(); if (t - dizSayT > 2600) { dizSayT = t; say(pick(lines || DIZ), 2200); }
    clearTimeout(dizT); dizT = setTimeout(() => { pet.classList.remove("dizzy"); say("…呼…", 1800); if (!doodling) idle(); }, 2200);
  }
  function shake(x){
    const d = x - extremeX; if (Math.abs(d) < 5) return;
    const dir = d > 0 ? 1 : -1;
    if (lastDir && dir !== lastDir) { const t = performance.now(); flips.push(t); flips = flips.filter(v => t - v < 1600); if (flips.length >= 4) dizzy(); }
    lastDir = dir; extremeX = x;
  }
  /* 摸頭 */
  const PAT = ["…！","…（僵住）","…不、不討厭…","…嗯…","…癢…","…（臉紅）"];
  let pattingT, heartT = 0, patSayT = 0, travel = 0, lx = 0, ly = 0, zone = "other", petting = false;
  const zoneOf = e => { const h = e.target.closest(".hit"); if (!h || !isOpen()) return "other";
    return h.classList.contains("hhead") ? "head" : h.classList.contains("hlamp") ? "lamp" : h.classList.contains("tool") ? "tool" : h.classList.contains("props") ? "props" : "other"; };
  function heart(){
    const i = document.createElement("i"); i.textContent = "♥"; i.style.left = (40 + Math.random()*22) + "%";
    document.getElementById("petHearts").appendChild(i); i.addEventListener("animationend", () => i.remove());
  }
  function pat(){
    if (pet.classList.contains("sleep")) { pet.classList.remove("sleep"); pet.classList.add("awake"); }
    pet.classList.remove("startle","yawn","poke"); pet.classList.add("petted"); petting = true; clearTimeout(idleT);
    const t = performance.now();
    if (t - heartT > 260) { heartT = t; heart(); }
    if (t - patSayT > 2600) { patSayT = t; say(pick(PAT), 1800); }
    clearTimeout(pattingT); pattingT = setTimeout(() => { petting = false; pet.classList.remove("petted"); if (!doodling) idle(); }, 700);
  }
  /* 偷筆來亂畫 */
  const STEAL = ["啊…我、我的筆…","…那、那個是我的…","…！（僵住）","…你、你要用嗎…？"];
  const DRAW = ["…你、你在畫什麼…","…畫、畫得…很好…","…（偷看）","…別畫太多…","…我、我也想畫…","…筆、筆要用完了…"];
  const BACK = ["…謝、謝謝…","…還好有還我…","…下次…說一聲…"];
  const cv = document.getElementById("doodle"), bar = document.getElementById("doodleBar");
  let doodling = false, tool = "", mode = "draw", strokes = [], cur = null, erasing = false, ex = 0, ey = 0, drawSayT = 0, scareT = 0;
  const STYLE = { pencil:{color:"#4b4b52", w:2.2, a:.85, name:"他的鉛筆", alt:"橡皮擦"}, pen:{color:"#2a3fd0", w:2.6, a:.95, name:"他的原子筆", alt:"立可帶"}, red:{color:"#d0262b", w:2.6, a:.95, name:"紅筆", alt:"立可帶"} };
  /* 拿著筆時，滑鼠變成那支筆（筆尖在左下角） */
  const PEN_CUR = {pencil:["#f2c14e","#4b4b52"], pen:["#2a3fd0","#2a3fd0"], red:["#d0262b","#d0262b"]};
  const penCursor = t => { const [body, tip] = PEN_CUR[t] || PEN_CUR.pen;
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><g transform='rotate(-45 16 16)'><rect x='9' y='12.5' width='20' height='7' rx='1.5' fill='" + (t === "pencil" ? body : "#fbfbf8") + "' stroke='#333' stroke-width='1.2'/>" + (t === "pencil" ? "" : "<rect x='22' y='12' width='8' height='8' rx='1.5' fill='" + body + "' stroke='#333' stroke-width='1.2'/>") + "<path d='M9 12.5 L1.5 16 L9 19.5 Z' fill='" + (t === "pencil" ? "#e9c99a" : "#ddd") + "' stroke='#333' stroke-width='1.2' stroke-linejoin='round'/><path d='M1.5 16 L4.5 14.6 L4.5 17.4 Z' fill='" + tip + "'/></g></svg>";
    return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\") 5 27, crosshair"; };
  const TAPE = {color:"#fdfdfb", w:12, a:1};
  const SCARE = ["QAQ","…QAQ…我、我的臉…","(´；ω；`)","Σ(ﾟдﾟ)！","…(╥﹏╥)","…不、不要畫臉…QAQ","((((；ﾟДﾟ))))"];
  const NS = "http://www.w3.org/2000/svg";
  const ICON_E = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21l-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="M5 11l9 9"/></svg>', ICON_T = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="6"/><circle cx="9" cy="12" r="1.6"/><path d="M15 12h6v5"/></svg>';
  /* 痕跡畫在底下那個元素裡面的 SVG，所以捲動、移動都由瀏覽器處理，不會晃 */
  function anchorAt(x, y){
    for (const el of document.elementsFromPoint(x, y)) {
      if (el === cv || el.closest("#doodleBar")) continue;
      if (el.closest("#pet")) return pet;
      return el.closest(".card,.tile,.panel,.head") || null;
    }
    return null;
  }
  const toLocal = (a, x, y) => { if (!a) return [x + scrollX, y + scrollY]; const r = a.getBoundingClientRect(); return [x - r.left - a.clientLeft, y - r.top - a.clientTop]; };
  const toScreen = (st, p, r) => st.a ? [r.left + st.a.clientLeft + p[0], r.top + st.a.clientTop + p[1]] : [p[0] - scrollX, p[1] - scrollY];
  const rectFor = (st, cache) => { if (!st.a) return null; let r = cache.get(st.a); if (!r) { r = st.a.getBoundingClientRect(); cache.set(st.a, r); } return r; };
  let docBox = null, seq = 0;
  const ensureDoc = () => { if (!docBox) { docBox = document.createElement("div"); docBox.id = "inkDoc"; document.body.appendChild(docBox); } return docBox; };
  function pathD(pts){
    const f = n => n.toFixed(1); let d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
    if (pts.length === 1) return d + "h.01";
    for (let i = 1; i < pts.length - 1; i++) d += "Q" + f(pts[i][0]) + " " + f(pts[i][1]) + " " + f((pts[i][0]+pts[i+1][0])/2) + " " + f((pts[i][1]+pts[i+1][1])/2);
    const l = pts[pts.length-1]; return d + "L" + f(l[0]) + " " + f(l[1]);
  }
  /* 每一筆都有自己的 SVG 和疊放順序，所以後畫的立可帶一定蓋在先畫的線上 */
  function renderStroke(st){
    if (st.a && !st.a.isConnected) return;
    if (!st.svg || !st.svg.isConnected) {
      const v = document.createElementNS(NS, "svg"); v.setAttribute("class", "inkvg"); v.style.zIndex = st.z;
      if (st.a) { if (getComputedStyle(st.a).position === "static") st.a.style.position = "relative"; st.a.appendChild(v); } else ensureDoc().appendChild(v);
      const mk = (w, al, color, dash) => { const e = document.createElementNS(NS, "path");
        e.setAttribute("fill", "none"); e.setAttribute("stroke", color); e.setAttribute("stroke-width", w); e.setAttribute("stroke-linecap", "round"); e.setAttribute("stroke-linejoin", "round"); e.setAttribute("opacity", al);
        if (dash) e.setAttribute("stroke-dasharray", dash); v.appendChild(e); return e; };
      st.svg = v;
      st.paths = st.mode === "pencil"
        ? [mk(st.w*.95, .5, st.color), mk(st.w*.75, .7, "#2c2c33", "1.4 .9 .6 1.8 .9 1.1"), mk(st.w*.6, .45, "#3a3a42", "2.2 1.4 .8 2.4")]
        : [mk(st.w, st.al, st.color)];
      if (st.tape) st.paths[0].style.filter = "drop-shadow(0 0 1px rgba(0,0,0,.45))";
    }
    const d = pathD(st.pts); st.paths.forEach(e => e.setAttribute("d", d));
    if (st.mode === "pencil") st.paths[2].setAttribute("d", pathD(st.pts.map((q, i) => [q[0] + Math.sin(i*12.9898 + st.z)*.5, q[1] + Math.cos(i*78.233 + st.z)*.5])));
  }
  function renderAll(){
    document.querySelectorAll("svg.inkvg").forEach(e => e.remove());
    strokes = strokes.filter(st => !st.a || st.a.isConnected);
    strokes.forEach(st => { st.svg = null; renderStroke(st); });
  }
  const kick = renderAll;
  /* 橡皮擦：把鉛筆的痕跡一小段一小段擦掉 */
  function eraseAt(x, y){
    const R = 9, cache = new Map(), out = []; let hit = false;
    for (const st of strokes) {
      if (st.mode !== "pencil" || (st.a && !st.a.isConnected)) { out.push(st); continue; }
      const r = rectFor(st, cache), keep = st.pts.map(p => { const q = toScreen(st, p, r); return Math.hypot(q[0]-x, q[1]-y) > R; });
      if (keep.every(Boolean)) { out.push(st); continue; }
      hit = true; let seg = [];
      st.pts.forEach((p, i) => { if (keep[i]) seg.push(p); else { if (seg.length > 1) out.push({...st, pts: seg, svg: null}); seg = []; } });
      if (seg.length > 1) out.push({...st, pts: seg, svg: null});
    }
    if (hit) { strokes = out; renderAll(); }
  }
  function eraseTrail(x, y){
    const d = Math.hypot(x - ex, y - ey), n = Math.max(1, Math.ceil(d / 3));
    for (let i = 1; i <= n; i++) eraseAt(ex + (x - ex)*i/n, ey + (y - ey)*i/n);
    ex = x; ey = y;
  }
  function addPoint(st, x, y){
    const d = Math.hypot(x - st.lx, y - st.ly); if (d < .5) return;
    const n = Math.ceil(d / 3);
    for (let i = 1; i <= n; i++) st.pts.push(toLocal(st.a, st.lx + (x - st.lx)*i/n, st.ly + (y - st.ly)*i/n));
    st.lx = x; st.ly = y; renderStroke(st);
  }
  /* 畫到小人臉上他會嚇到 */
  function onFace(x, y){
    if (!isOpen()) return false;
    const r = pet.getBoundingClientRect();
    return x > r.left + r.width*.36 && x < r.left + r.width*.69 && y > r.top + r.height*.08 && y < r.top + r.height*.42;
  }
  function scare(){
    const t = performance.now(); if (t - scareT < 1400) return; scareT = t;
    pet.classList.remove("sleep","yawn","petted","dizzy","startle"); pet.classList.add("awake"); void pet.offsetWidth; pet.classList.add("startle");
    clearTimeout(stT); stT = setTimeout(() => pet.classList.remove("startle"), 520);
    say(pick(SCARE), 2400); talk(1000);
  }
  function setMode(m){
    mode = m;
    cv.style.pointerEvents = m === "hand" ? "none" : "";   /* 暫時放下筆：畫布不擋滑鼠，可以點頁面 */
    cv.style.cursor = m === "erase" ? "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Ccircle cx='11' cy='11' r='9' fill='none' stroke='%23333' stroke-width='1.5'/%3E%3C/svg%3E\") 11 11, auto" : m === "draw" ? penCursor(tool) : "crosshair";
    document.getElementById("dbDraw").setAttribute("aria-pressed", m === "draw"); document.getElementById("dbAlt").setAttribute("aria-pressed", m === "erase" || m === "tape");
    document.getElementById("dbHand").setAttribute("aria-pressed", m === "hand");
  }
  function steal(z){
    if (doodling) return;
    if (z === "tool" && lang === "ot") return wake();   /* 其他語言：手上沒有筆 */
    tool = z === "tool" ? (lang === "en" ? "pen" : "pencil") : (lang === "en" ? "pencil" : "pen");
    doodling = true; clearTimeout(idleT);
    if (pet.classList.contains("sleep")) { pet.classList.remove("sleep"); pet.classList.add("awake"); }
    pet.classList.add("stolen","gone-" + tool); say(pick(STEAL), 2600); talk(900);
    document.getElementById("dbLabel").textContent = tool === "pen" ? "原子筆" : "鉛筆";
    document.getElementById("dbBack").textContent = "還給他";
    const alt = document.getElementById("dbAlt"); alt.innerHTML = tool !== "pencil" ? ICON_T : ICON_E; alt.setAttribute("aria-label", STYLE[tool].alt); alt.title = STYLE[tool].alt; setMode("draw");
    cv.hidden = false; bar.hidden = false; kick();
    document.getElementById("dbBack").focus();
  }
  /* 作業本彩蛋：從「隨機生成」掉出來的紅筆，拿起來就能畫（跟原子筆一樣，可以用立可帶） */
  window.petRedPen = () => {
    if (doodling) return false;
    tool = "red"; doodling = true;
    document.getElementById("dbLabel").textContent = "紅筆";
    document.getElementById("dbBack").textContent = "放下紅筆";
    const alt = document.getElementById("dbAlt"); alt.innerHTML = ICON_T; alt.setAttribute("aria-label", STYLE.red.alt); alt.title = STYLE.red.alt; setMode("draw");
    cv.hidden = false; bar.hidden = false; kick();
    document.getElementById("dbBack").focus();
    return true;
  };
  /* 作業本彩蛋：小考。卡片拖過來，他會試著唸，會的開心、不會的慌張 */
  const Q = {
    all:["這、這個我會！","…簡單（小聲）","我、我念給你聽…"],
    some:["有、有一個不會…","這個字…好像在哪看過…","…半對吧？"],
    none:["全、全部不會…","…這、這是什麼字…","老師沒教過…QAQ","（偷偷看旁邊）…"],
    en1:["…這個我知道！","…英、英文課有教…","念、念得出來！"],
    en0:["…ㄜ…這怎麼念…","字、字母太多了…","…（裝死）","Sor…ry…？"],
    ot:["…看不懂…","這、這是哪國的字…","…不是中文吧…？","不要考這個啦…"]
  };
  let quizT;
  /* 跟「曾經的家人們」有關的字：只有一點點反應，不多說 */
  const FAMILY = [
    ["領",["…領。（停了一下）……我會唸。","……領。…嗯，這個我會。"]],
    ["情",["…情。（看了很久）","情…這個字我會寫。"]],
    ["約",["…約。","……約。（手指在桌上描了一下）"]],
    ["滿",["…滿。（小聲）","滿……圓滿的滿。"]],
    ["若",["…這個字…有人教過我。","……若。（摸了摸紙邊）"]],
    ["水",["水…這個字，有人教過我寫。"]],
    ["予",["…予。這是我名字的字。","予…（點頭）我會。"]],
    ["路",["路……一路順風的路。","…這是我的名字。"]],
    ["采",["…（盯著看了一下）…采。"]],["宇",["…宇。（眨眼）"]],["安",["…安。平安的安。"]],["愿",["…愿。（看了很久，沒說話）"]],
  ];
  /* 小玟（薛玟儒）的字：像對家人那樣的喜歡，嘴上不太說，但會冒愛心 */
  const WEN = [["玟",["玟…小玟的玟。","…小玟的字。（笑了一下）","玟。…晚點要幫他綁頭髮。"]],
    ["儒",["儒…小玟名字裡的字。","…儒。嗯，我認得。"]],["薛",["薛…小玟的姓。","…薛。（點點頭）"]]];
  /* 千分之一：只有醒著時戳他，才偶爾說一點以前的事（只說小事）；叫醒、給字小考都不會出現 */
  const MEMORY = ["…以前有人吃飯總是搶最後一塊，每次都被罵。","…以前有人教我寫字，寫錯了也不生氣。","…以前，有人會在我手心放一顆糖。所以我也帶著。",
    "以前住的地方冬天會漏風…很吵，可是很暖和。","…以前有人說自己是領袖。（笑了一下）","…以前也有人，會等我回家。"];
  window.petMemory = line => Math.random() < .001 ? pick(MEMORY) : line;
  window.petQuiz = q => {
    if (!isOpen()) openFromDock();
    clearTimeout(idleT); pet.classList.remove("sleep","yawn"); pet.classList.add("awake");
    let line;
    if (q.kind === "zh") {
      const bad = q.chars.filter(c => !q.known.includes(c));
      if (!bad.length) line = (q.chars.length === 1 ? "「" + q.text + "」…" + (q.reading || "") + "！" : pick(Q.all) + "「" + q.text + "」…" + q.reading);
      else if (bad.length < q.chars.length) line = "「" + q.known.join("") + "」我會…「" + bad.join("") + "」" + pick(["…不、不會…","…看不懂…","是、是什麼…？"]);
      else line = q.chars.length === 1 ? "「" + q.text + "」…" + pick(["這、這是什麼字…","沒看過…","…不會念…QAQ","（假裝在想）…"]) : pick(Q.none);
    } else if (q.kind === "en") line = "「" + q.text + "」" + pick(q.score ? Q.en1 : Q.en0);
    else line = pick(Q.ot);
    const fam = q.kind === "zh" && FAMILY.filter(([c]) => q.chars.includes(c));
    const wen = q.kind === "zh" && WEN.filter(([c]) => q.chars.includes(c));
    const quiet = !(wen && wen.length) && fam && fam.length;
    if (wen && wen.length) { line = pick(pick(wen)[1]); }
    else if (quiet) { const f = pick(fam); line = pick(f[1]); }   /* 認得，但安靜下來：不冒愛心、也不慌張 */
    say(line, 3600); talk(1400);
    if (wen && wen.length) { heart(); setTimeout(heart, 350); }
    else if (quiet) {}
    else if (q.score >= 100) { heart(); setTimeout(heart, 250); }
    else { pet.classList.remove("puzzled"); void pet.offsetWidth; pet.classList.add("puzzled"); setTimeout(() => pet.classList.remove("puzzled"), 2800); }
    clearTimeout(quizT); quizT = setTimeout(idle, 3800);
  };
  function giveBack(){
    if (!doodling) return;
    if (tool === "red") { doodling = false; cv.hidden = true; bar.hidden = true; cur = null; erasing = false; kick(); window.dispatchEvent(new Event("huazi-redpen-back")); return; }
    doodling = false; cv.hidden = true; bar.hidden = true; cur = null; erasing = false;
    pet.classList.remove("stolen","gone-pen","gone-pencil"); say(pick(BACK), 2600); talk(900); idle(); kick();
  }
  cv.addEventListener("pointerdown", e => {
    try { cv.setPointerCapture(e.pointerId); } catch {}
    if (onFace(e.clientX, e.clientY)) scare();
    if (mode === "erase") { erasing = true; ex = e.clientX; ey = e.clientY; eraseAt(ex, ey); return; }
    const a = anchorAt(e.clientX, e.clientY), S = mode === "tape" ? TAPE : STYLE[tool];
    cur = {mode: tool !== "pencil" ? (mode === "tape" ? "tape" : "pen") : "pencil", tape: mode === "tape", color: S.color, w: S.w, al: S.a, a, z: 3 + Math.min(seq++, 10), pts: [toLocal(a, e.clientX, e.clientY)], lx: e.clientX, ly: e.clientY};
    strokes.push(cur); renderStroke(cur);
  });
  cv.addEventListener("pointermove", e => {
    if (cur) addPoint(cur, e.clientX, e.clientY);
    else if (erasing) eraseTrail(e.clientX, e.clientY);
    else return;
    if (onFace(e.clientX, e.clientY)) scare();
  });
  const lift = () => { cur = null; erasing = false;
    const t = performance.now(); if (strokes.length && strokes.length % 4 === 0 && t - drawSayT > 5000) { drawSayT = t; say(pick(DRAW), 2400); talk(900); } };
  cv.addEventListener("pointerup", lift); cv.addEventListener("pointercancel", lift);
  document.getElementById("dbDraw").addEventListener("click", () => setMode("draw"));
  document.getElementById("dbHand").addEventListener("click", () => setMode(mode === "hand" ? "draw" : "hand"));
  document.getElementById("dbAlt").addEventListener("click", () => setMode(tool !== "pencil" ? "tape" : "erase"));
  document.getElementById("dbBack").addEventListener("click", giveBack);
  document.getElementById("dbClear").addEventListener("click", () => { strokes = []; kick(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && doodling) giveBack(); });
  /* 彩蛋：把他手上的書拖到畫面正中央 → 解鎖「作業本」風格 */
  const BOOK_PICK = ["啊、我的書…！","還、還我…","…那是我的","不要拿走…"];
  const BOOK_BACK = ["…呼","還好…","…謝謝"];
  const BOOK_OK = ["…被、被看到了","那、那是作業…","…不要看裡面！"];
  let ghost = null, ring = null, gdx = 0, gdy = 0, home = null;
  const nearCenter = (x, y) => Math.hypot(x - vw()/2, y - vh()/2) < Math.min(vw(), vh()) * .16;
  function bookDown(e){
    const img = pet.querySelector(lang === "ot" ? ".book" : ".notebook"); if (!img) return;
    const r = img.getBoundingClientRect(); home = r;
    ghost = img.cloneNode(false); ghost.className = "bookGhost"; ghost.removeAttribute("style");
    Object.assign(ghost.style, {left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px"});
    document.body.appendChild(ghost); gdx = e.clientX - r.left - r.width/2; gdy = e.clientY - r.top - r.height/2;
    if (!ring) { ring = document.createElement("div"); ring.id = "bookRing"; ring.setAttribute("aria-hidden","true"); ring.innerHTML = "<span>放到這裡</span>"; document.body.appendChild(ring); }
    ring.classList.remove("hot"); ring.classList.add("on");
    pet.classList.add("book-out");
    if (pet.classList.contains("sleep")) { pet.classList.remove("sleep"); pet.classList.add("awake"); }
    say(pick(BOOK_PICK), 2200); talk(900); clearTimeout(idleT);
    try { e.target.setPointerCapture(e.pointerId); } catch {}
    e.target.addEventListener("pointermove", bookMove); e.target.addEventListener("pointerup", bookUp); e.target.addEventListener("pointercancel", bookUp);
  }
  function bookMove(e){
    if (!ghost) return;
    const cx = e.clientX - gdx, cy = e.clientY - gdy;
    ghost.style.left = (cx - home.width/2) + "px"; ghost.style.top = (cy - home.height/2) + "px";
    ghost.classList.add("lift"); ring.classList.toggle("hot", nearCenter(cx, cy));
  }
  function bookUp(e){
    const t = e.currentTarget; t.removeEventListener("pointermove", bookMove); t.removeEventListener("pointerup", bookUp); t.removeEventListener("pointercancel", bookUp);
    if (!ghost) return;
    const g = ghost; ghost = null; ring.classList.remove("on","hot");
    const cx = e.clientX - gdx, cy = e.clientY - gdy;
    if (e.type === "pointerup" && nearCenter(cx, cy)) {
      g.classList.add("win"); g.style.left = (vw()/2 - home.width/2) + "px"; g.style.top = (vh()/2 - home.height/2) + "px";
      say(pick(BOOK_OK), 2600); talk(1000);
      window.dispatchEvent(new CustomEvent("huazi-unlock", {detail: "notebook"}));
    } else {
      g.classList.add("back"); g.style.left = home.left + "px"; g.style.top = home.top + "px";
      say(pick(BOOK_BACK), 1800); talk(700);
    }
    setTimeout(() => { g.remove(); pet.classList.remove("book-out"); idle(); }, 650);
  }
  pet.addEventListener("pointerdown", e => {
    if (e.target.closest(".hbook") && isOpen() && !doodling) { e.preventDefault(); return bookDown(e); }
    if (e.target.closest(".petx") || !e.target.closest(".hit")) return;
    zone = zoneOf(e); moved = false; travel = 0; lastDir = 0; extremeX = e.clientX; flips = []; lx = e.clientX; ly = e.clientY; sx = e.clientX; sy = e.clientY;
    const r0 = pet.getBoundingClientRect(); ox = r0.left; oy = r0.top;
    try { pet.setPointerCapture(e.pointerId); } catch {}
  });
  pet.addEventListener("pointermove", e => {
    if (!pet.hasPointerCapture(e.pointerId)) return;
    if (zone === "head") { travel += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly); lx = e.clientX; ly = e.clientY; if (travel > 30) pat(); return; }
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) > 6) { moved = true; pet.classList.add("drag"); if (dock) { dock = ""; pet.classList.remove("closed", "dock-l", "dock-r"); } }
    if (moved) { px = Math.max(-PW()*.75, Math.min(vw() - PW()*.25, ox + dx)); py = Math.max(0, Math.min(vh() - PH(), oy + dy)); place(); shake(e.clientX); }
  });
  const end = (e, cancel) => {
    if (!pet.hasPointerCapture(e.pointerId)) return;
    pet.releasePointerCapture(e.pointerId); pet.classList.remove("drag");
    if (zone === "head") { if (travel < 8 && !cancel) wake(); return; }
    if (moved) { setDock(px <= 24 ? "l" : px + PW() >= vw() - 24 ? "r" : ""); }   /* 拖進左右兩側就自動收起 */
    else if (!cancel) { if (!isOpen()) openFromDock(); else if (zone === "lamp") toggleLamp(); else if (zone === "tool" || zone === "props") steal(zone); else wake(); }
  };
  pet.addEventListener("pointerup", e => end(e, false));
  pet.addEventListener("pointercancel", e => end(e, true));
  document.getElementById("petX").addEventListener("click", () => setDock(px + PW()/2 < vw()/2 ? "l" : "r"));
  document.getElementById("petDesk").addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); isOpen() ? wake() : openFromDock(); }
  });
  if (cSel) cSel.addEventListener("change", () => applyLang(false));
  pet.classList.remove("lang-zh"); pet.classList.add("lang-" + lang);
  /* 眼睛和眼皮用同一個 class 一起眨，間隔隨機比較自然 */
  (function blinkLoop(){
    pet.classList.add("blink");
    setTimeout(() => {
      pet.classList.remove("blink");
      setTimeout(blinkLoop, Math.random() < .2 ? 160 : 2200 + Math.random() * 3200);
    }, 130);
  })();
  py = vh() - PH(); applyDock(); window.addEventListener("resize", applyDock); try { new ResizeObserver(applyDock).observe(document.documentElement); } catch {}
  [800, 2000, 4000].forEach(t => setTimeout(applyDock, t));
  paintLamp();
})();
