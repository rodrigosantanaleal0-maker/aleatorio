/* ritmo. Loja conceito: academia de dia, pijamas à noite */
{
// ---------- Cores ----------
const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb2hex = (r) => "#" + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const shade = (h, amt) => rgb2hex(hex2rgb(h).map((v) => v + amt));
const tint = (h, k = 0.82) => rgb2hex(hex2rgb(h).map((v) => v + (255 - v) * k));
const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };

// ---------- Ilustrações de peças (SVG) ----------
const SHAPES = {
  legging: (c) => `
    <path d="M62 20h76l6 40-14 168h-26l-4-130-4 130H70L56 60z" fill="${c}"/>
    <path d="M62 20h76l2 16H60z" fill="${shade(c, -25)}"/>
    <path d="M100 44v54" stroke="${shade(c, -30)}" stroke-width="2"/>`,
  top: (c) => `
    <path d="M60 40c10 0 18 14 40 14s30-14 40-14l10 40c-6 30-16 60-50 64-34-4-44-34-50-64z" fill="${c}"/>
    <path d="M52 118c14 22 30 28 48 28s34-6 48-28v20c-12 14-28 22-48 22s-36-8-48-22z" fill="${shade(c, -25)}"/>
    <path d="M70 40l30 40 30-40" fill="none" stroke="${shade(c, -30)}" stroke-width="3"/>`,
  tee: (c) => `
    <path d="M70 26l-44 22 14 34 20-8v140h80V74l20 8 14-34-44-22c-6 14-18 20-30 20s-24-6-30-20z" fill="${c}"/>
    <path d="M70 26c6 14 18 20 30 20s24-6 30-20" fill="none" stroke="${shade(c, -30)}" stroke-width="4"/>`,
  shorts: (c) => `
    <path d="M48 60h104l14 110h-56l-10-50-10 50H34z" fill="${c}"/>
    <path d="M48 60h104v16H48z" fill="${shade(c, -25)}"/>
    <path d="M40 150h56M104 150h56" stroke="${shade(c, 30)}" stroke-width="3"/>`,
  jacket: (c) => `
    <path d="M72 24l-46 24 8 160h132l8-160-46-24c-4 12-14 18-28 18s-24-6-28-18z" fill="${c}"/>
    <path d="M100 42v166" stroke="${shade(c, -35)}" stroke-width="3"/>
    <path d="M72 24c-6 20 6 34 28 34s34-14 28-34" fill="${shade(c, -20)}"/>
    <path d="M44 150h40M116 150h40" stroke="${shade(c, -25)}" stroke-width="3"/>`,
  pjshirt: (c) => `
    <path d="M74 24l-48 24 12 40 22-8v136h80V80l22 8 12-40-48-24-26 30z" fill="${c}"/>
    <path d="M74 24l26 30 26-30-8-4-18 20-18-20z" fill="${shade(c, -25)}"/>
    <path d="M100 56v160" stroke="${shade(c, -30)}" stroke-width="2"/>
    ${[80, 110, 140, 170, 200].map((y) => `<circle cx="108" cy="${y}" r="3.5" fill="${shade(c, -40)}"/>`).join("")}`,
  pjpants: (c) => `
    <path d="M56 24h88l12 204h-48l-8-150-8 150H44z" fill="${c}"/>
    <path d="M56 24h88v14H56z" fill="${shade(c, -25)}"/>
    ${[60, 100, 140, 180].map((y) => `<path d="M60 ${y}h80" stroke="${shade(c, -18)}" stroke-width="2" stroke-dasharray="4 6"/>`).join("")}`,
  set: (c) => `
    <path d="M68 130h64l8 100h-32l-8-70-8 70H60z" fill="${shade(c, -18)}"/>
    <path d="M76 18l-42 20 10 34 18-6v84h76V66l18 6 10-34-42-20-24 26z" fill="${c}"/>
    <path d="M76 18l24 26 24-26-8-4-16 18-16-18z" fill="${shade(c, -28)}"/>
    ${[66, 92, 118, 142].map((y) => `<circle cx="104" cy="${y}" r="3" fill="${shade(c, -40)}"/>`).join("")}`,
  gown: (c) => `
    <path d="M78 22h6l6 40h20l6-40h6l6 44c26 40 34 100 40 162H26c6-62 14-122 40-162z" fill="${c}"/>
    <path d="M66 66c20 10 48 10 68 0" fill="none" stroke="${shade(c, -30)}" stroke-width="4"/>
    <path d="M30 210c40 8 100 8 140 0" fill="none" stroke="${shade(c, 25)}" stroke-width="3"/>`,
  robe: (c) => `
    <path d="M74 20l-50 28 6 174h140l6-174-50-28-26 60z" fill="${c}"/>
    <path d="M74 20l26 60 26-60" fill="none" stroke="${shade(c, -30)}" stroke-width="6"/>
    <path d="M40 120h120" stroke="${shade(c, -30)}" stroke-width="8"/>
    <path d="M98 120l-14 50M102 120l14 50" stroke="${shade(c, -30)}" stroke-width="6"/>`,
  mask: (c) => `
    <path d="M20 110c0-28 34-40 80-24 46-16 80-4 80 24 0 30-30 42-56 36-12-3-16-12-24-12s-12 9-24 12c-26 6-56-6-56-36z" fill="${c}"/>
    <path d="M44 112c10 8 26 8 36 0M120 112c10 8 26 8 36 0" fill="none" stroke="${shade(c, -40)}" stroke-width="3" stroke-linecap="round"/>`,
};
let gid = 0;
const art = (shape, color) => {
  const id = "sh" + gid++;
  const body = SHAPES[shape](color);
  const sheen = body.replace(/fill="#[0-9a-f]{6}"/g, `fill="url(#${id})"`).replace(/stroke="[^"]+"/g, 'stroke="none"');
  return `<svg viewBox="0 0 200 240" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#1c0f33" stop-opacity=".14"/></linearGradient></defs>
    ${body}${sheen}</svg>`;
};

// ---------- Catálogo (tons leves) ----------
const PRODUCTS = [
  { id: "leg-pulse", mode: "dia", type: "Leggings", name: "Legging Pulse", desc: "Cintura alta, compressão leve e bolso lateral", price: 229, shape: "legging", colors: ["#ff9a5c", "#8fd9d6", "#b9a2f5"], badge: "Mais vendida", stock: 3, pop: 10 },
  { id: "top-sprint", mode: "dia", type: "Tops", name: "Top Sprint", desc: "Sustentação média, alças cruzadas", price: 149, shape: "top", colors: ["#8fd9d6", "#ffb48a", "#cdb8ff"], pop: 8 },
  { id: "tee-breeze", mode: "dia", type: "Camisetas", name: "Camiseta Breeze", desc: "Dry-fit com furos de ventilação", price: 129, shape: "tee", colors: ["#b9a2f5", "#a8e0b8", "#ffc79e"], pop: 6 },
  { id: "sho-stride", mode: "dia", type: "Shorts", name: "Short Stride 2 em 1", desc: "Bermuda com ciclista interna", price: 169, old: 199, shape: "shorts", colors: ["#7fc8e8", "#ff9a5c"], badge: "-15%", pop: 7 },
  { id: "jac-dawn", mode: "dia", type: "Casacos", name: "Jaqueta Dawn", desc: "Corta-vento leve, dobra no próprio bolso", price: 349, shape: "jacket", colors: ["#ffc79e", "#a8d8ea"], badge: "Novo", pop: 5 },
  { id: "leg-flare", mode: "dia", type: "Leggings", name: "Flare Studio", desc: "Para pilates e yoga, toque de pele", price: 239, shape: "legging", colors: ["#cdb8ff", "#f5b8c8"], pop: 4 },
  { id: "top-core", mode: "dia", type: "Tops", name: "Top Core", desc: "Alta sustentação para impacto", price: 169, shape: "top", colors: ["#b9a2f5", "#8fd9d6"], stock: 2, pop: 3 },
  { id: "tee-crop", mode: "dia", type: "Camisetas", name: "Cropped Tempo", desc: "Algodão orgânico, corte boxy", price: 119, shape: "tee", colors: ["#ffb48a", "#8fd9d6"], pop: 2 },
  { id: "set-lua", mode: "noite", type: "Conjuntos", name: "Conjunto Lua", desc: "Camisa e calça em modal acetinado", price: 329, shape: "set", colors: ["#b9a2f5", "#a8d8ea", "#f5b8c8"], badge: "Mais vendido", pop: 10 },
  { id: "pjs-nuvem", mode: "noite", type: "Camisas", name: "Camisa Nuvem", desc: "Algodão penteado, botões de madrepérola", price: 179, shape: "pjshirt", colors: ["#a8d8ea", "#e6dcf7"], pop: 6 },
  { id: "pjp-sereno", mode: "noite", type: "Calças", name: "Calça Sereno", desc: "Cós de amarração, bolsos fundos", price: 159, shape: "pjpants", colors: ["#9fb6f0", "#f5b8c8", "#c4b0f2"], pop: 7 },
  { id: "gown-orvalho", mode: "noite", type: "Camisolas", name: "Camisola Orvalho", desc: "Modal fluido, alças reguláveis", price: 199, old: 239, shape: "gown", colors: ["#f5b8c8", "#c4b0f2"], badge: "-17%", stock: 4, pop: 8 },
  { id: "robe-brisa", mode: "noite", type: "Robes", name: "Robe Brisa", desc: "Waffle leve, do banho ao café", price: 289, shape: "robe", colors: ["#e6dcf7", "#a8d8ea"], badge: "Novo", pop: 5 },
  { id: "mask-sonho", mode: "noite", type: "Acessórios", name: "Máscara Sonho", desc: "Seda amoreira, bloqueia toda a luz", price: 89, shape: "mask", colors: ["#c4b0f2", "#f5b8c8", "#9fb6f0"], pop: 9 },
  { id: "set-aurora", mode: "noite", type: "Conjuntos", name: "Conjunto Aurora", desc: "Flanela leve para noites frias", price: 299, shape: "set", colors: ["#f5b8c8", "#9fb6f0"], pop: 4 },
  { id: "pjp-cais", mode: "noite", type: "Calças", name: "Calça Cais", desc: "Listrada, malha canelada", price: 149, shape: "pjpants", colors: ["#a8d8ea", "#e6dcf7"], pop: 3 },
];

const STAGES = [
  { at: 6, id: "leg-pulse", title: "Acorda o corpo.", text: "Corrida antes do trânsito, com a Legging Pulse." },
  { at: 12, id: "top-sprint", title: "Treino no intervalo.", text: "Top Sprint: sustenta no burpee, some por baixo da camisa." },
  { at: 18, id: "jac-dawn", title: "Volta leve pra casa.", text: "Jaqueta Dawn, corta-vento que cabe no bolso." },
  { at: 23, id: "set-lua", title: "Desliga.", text: "Conjunto Lua em modal gelado. Dormir também é treino." },
];

// ---------- Estado ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let mode = "dia";
let filter = "Todos";
let sort = "pop";
let cart = store.get("ritmo-cart-v2", []);
const chosenColor = {};
const FREE_SHIP = 299;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = (s) => document.querySelector(s);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const colorOf = (p) => chosenColor[p.id] || p.colors[0];
const sizesOf = (p) => (p.type === "Acessórios" ? ["Único"] : ["PP", "P", "M", "G", "GG"]);
const delivery = () => {
  const d = new Date(); let n = 0;
  while (n < 3) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; }
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
};

// ---------- Abertura ----------
$("#heroA").innerHTML = art("legging", "#ff9a5c");
$("#heroB").innerHTML = art("set", "#b9a2f5");

// ---------- Cena: o dia em 24 horas ----------
const sceneArt = $("#sceneArt");
sceneArt.innerHTML = STAGES.map((s) => `<div class="stage-item">${art(byId(s.id).shape, byId(s.id).colors[0])}</div>`).join("");
$("#captions").innerHTML = STAGES.map((s) => {
  const p = byId(s.id);
  return `<div class="cap"><h3>${s.title}</h3><p>${s.text} <span class="price">${brl(p.price)}</span></p></div>`;
}).join("");
const skyStops = ["#fff3ea", "#eafcfb", "#fff0e6", "#efe9ff"];
const stageEls = [...sceneArt.children];
const capEls = [...$("#captions").children];
let lastStage = -1;

function updateScene() {
  const sec = $("#dia");
  const r = sec.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  const hours = 6 + t * 17;
  const h = Math.floor(hours), m = Math.floor((hours - h) * 60 / 5) * 5;
  $("#clock").textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const seg = t * (skyStops.length - 1), i = Math.min(skyStops.length - 2, Math.floor(seg));
  $("#scenePin").style.background = mix(skyStops[i], skyStops[i + 1], seg - i);
  $("#dayDot").style.left = t * 100 + "%";
  $("#dayDot").style.borderColor = t > 0.75 ? "#7b2cff" : "#ff6b00";
  const stage = Math.min(STAGES.length - 1, Math.floor(t * STAGES.length));
  if (stage !== lastStage) {
    stageEls.forEach((el, k) => el.classList.toggle("on", k === stage));
    capEls.forEach((el, k) => el.classList.toggle("on", k === stage));
    lastStage = stage;
  }
}

// ---------- Texto que acende ----------
const stEl = $("#statementText");
const HL = ["ritmo."];
stEl.innerHTML = stEl.textContent.split(" ").map((w) => `<span class="w${HL.includes(w) ? " hl" : ""}">${w}</span>`).join(" ");
const words = [...stEl.querySelectorAll(".w")];
function updateStatement() {
  const r = stEl.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
  const lit = Math.round(t * words.length);
  words.forEach((w, k) => w.classList.toggle("lit", k < lit));
}

// ---------- Paralaxe da abertura ----------
function updateHero() {
  const y = Math.min(scrollY, 800);
  $("#heroA").style.setProperty("--ya", `${-y * 0.12}px`);
  $("#heroB").style.setProperty("--yb", `${-y * 0.2}px`);
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateScene(); updateStatement(); if (!reduce) updateHero(); ticking = false; });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

// ---------- Entradas e contadores ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || "";
  if (reduce || !end) { el.textContent = end + suf; return; }
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 1200);
    el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------- Loja ----------
function renderFilters() {
  const types = ["Todos", ...new Set(PRODUCTS.filter((p) => p.mode === mode).map((p) => p.type))];
  $("#filters").innerHTML = types.map((t) => `<button class="chip" aria-pressed="${t === filter}" data-filter="${t}">${t}</button>`).join("") +
    `<label class="sort"><span class="sr-only">Ordenar</span><select id="sort">
      <option value="pop"${sort === "pop" ? " selected" : ""}>Mais vendidos</option>
      <option value="asc"${sort === "asc" ? " selected" : ""}>Menor preço</option>
      <option value="desc"${sort === "desc" ? " selected" : ""}>Maior preço</option></select></label>`;
}

function renderGrid() {
  const list = PRODUCTS.filter((p) => p.mode === mode && (filter === "Todos" || p.type === filter))
    .sort((a, b) => (sort === "asc" ? a.price - b.price : sort === "desc" ? b.price - a.price : b.pop - a.pop));
  $("#grid").innerHTML = list.map((p, i) => {
    const color = colorOf(p);
    return `<article class="card" style="animation-delay:${i * 60}ms">
      <div class="card-frame">
        <button class="card-media" style="--tint:${tint(color, 0.8)}" data-open="${p.id}" aria-label="Ver detalhes de ${p.name}">${art(p.shape, color)}</button>
        ${p.badge ? `<span class="badge${p.old ? " sale" : ""}">${p.badge}</span>` : ""}
        <button class="quick-add" data-open="${p.id}" aria-label="Escolher tamanho de ${p.name}">+</button>
      </div>
      <div class="card-info">
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)}</div>
      </div>
      <div class="swatches">${p.colors.map((c, k) => `<button class="sw" style="background:${c}" aria-label="Cor ${k + 1} de ${p.colors.length}" aria-pressed="${c === color}" data-sw="${p.id}" data-color="${c}"></button>`).join("")}</div>
      ${p.stock ? `<p class="low">Últimas ${p.stock} unidades</p>` : ""}
    </article>`;
  }).join("");
}

function renderCart() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartOpen").setAttribute("aria-label", `Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`);
  $("#subtotal").textContent = brl(subtotal);
  const left = FREE_SHIP - subtotal;
  $("#shipMsg").innerHTML = !count ? "Frete grátis em compras acima de <b>R$ 299</b>"
    : left > 0 ? `Faltam <b>${brl(left)}</b> para o frete grátis` : "Você ganhou <b>frete grátis</b>";
  $("#shipBar").style.width = Math.min(100, (subtotal / FREE_SHIP) * 100) + "%";
  $("#checkout").disabled = !count;
  $("#checkout").textContent = count ? `Finalizar compra · ${brl(subtotal)}` : "Finalizar compra";
  let html = cart.length ? cart.map((l, i) => {
    const p = byId(l.id);
    return `<li class="line">
      <div class="line-media" style="background:${tint(l.color, 0.8)}">${art(p.shape, l.color)}</div>
      <div><h4>${p.name}</h4><small>Tamanho ${l.size}</small>
        <div class="line-actions">
          <div class="qty"><button data-qty="${i}" data-d="-1" aria-label="Diminuir quantidade">−</button><span>${l.qty}</span><button data-qty="${i}" data-d="1" aria-label="Aumentar quantidade">+</button></div>
          <button class="remove" data-remove="${i}">Remover</button>
        </div>
      </div>
      <strong>${brl(p.price * l.qty)}</strong>
    </li>`;
  }).join("") : `<li class="empty"><b>Sua sacola está vazia.</b><br/>Comece pelo treino ou pelo descanso.<br/><button class="btn ghost" data-go-shop>Ver a loja</button></li>`;
  // Sugestão para completar a compra
  if (cart.length && left > 0) {
    const inCart = new Set(cart.map((l) => l.id));
    const sug = PRODUCTS.filter((p) => !inCart.has(p.id)).sort((a, b) => Math.abs(a.price - left) - Math.abs(b.price - left))[0];
    if (sug) html += `<li class="suggest"><span>Complete o frete grátis</span>
      <div class="line"><div class="line-media" style="background:${tint(sug.colors[0], 0.8)}">${art(sug.shape, sug.colors[0])}</div>
      <div><h4>${sug.name}</h4><small>${brl(sug.price)}</small></div>
      <button class="btn ghost small" data-open="${sug.id}">Ver</button></div></li>`;
  }
  $("#lines").innerHTML = html;
  store.set("ritmo-cart-v2", cart);
}

function setMode(next) {
  if (next === mode) return;
  mode = next; filter = "Todos";
  document.querySelectorAll(".segment button").forEach((b) => b.setAttribute("aria-selected", b.dataset.mode === mode));
  $(".segment").classList.toggle("night", mode === "noite");
  renderFilters(); renderGrid();
}

function addToCart(id, size, color) {
  const p = byId(id);
  const line = cart.find((l) => l.id === id && l.size === size && l.color === color);
  line ? line.qty++ : cart.push({ id, size, color, qty: 1 });
  renderCart();
  const b = $("#cartCount");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(`${p.name}, tamanho ${size}, na sacola.`, "Ver sacola", () => openCart(true));
}

let toastT;
function toast(msg, action, fn) {
  const t = $("#toast");
  t.innerHTML = `<span></span>${action ? `<button>${action}</button>` : ""}`;
  t.firstChild.textContent = msg;
  if (action) t.querySelector("button").onclick = () => { t.classList.remove("show"); fn(); };
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 4000);
}

// ---------- Visualização rápida ----------
let lastFocus;
function openQuick(id) {
  const p = byId(id);
  let color = colorOf(p);
  const sizes = sizesOf(p);
  let size = sizes.length === 1 ? sizes[0] : null;
  let warn = false;
  const body = $("#quickBody");
  const draw = () => {
    body.innerHTML = `
      <div class="quick-media" style="--tint:${tint(color, 0.8)}">${art(p.shape, color)}</div>
      <div class="quick-info">
        <p class="type">${p.mode === "dia" ? "Movimento" : "Descanso"} · ${p.type}</p>
        <h3 id="quickTitle">${p.name}</h3>
        <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)} <span class="installment">ou 6x de ${brl(p.price / 6)} sem juros</span></div>
        <p>${p.desc}. ${p.mode === "dia" ? "Elasticidade em 4 vias e proteção UPF 50+." : "Costuras planas, sem etiquetas, pode ir à máquina."}</p>
        <span class="label">Cor</span>
        <div class="swatches">${p.colors.map((c, k) => `<button class="sw lg" style="background:${c}" aria-pressed="${c === color}" data-qc="${c}" aria-label="Cor ${k + 1}"></button>`).join("")}</div>
        ${sizes.length > 1 ? `<div class="label-row"><span class="label">Tamanho</span><span class="hint">${p.mode === "dia" ? "Veste justo. Entre dois tamanhos, escolha o maior." : "Modelagem soltinha. Escolha o seu tamanho de sempre."}</span></div>
        <div class="sizes" role="radiogroup" aria-label="Tamanho">${sizes.map((s) => `<button class="size" role="radio" aria-checked="${s === size}" aria-pressed="${s === size}" data-qs="${s}">${s}</button>`).join("")}</div>
        ${warn ? `<p class="warn" role="alert">Escolha um tamanho para continuar.</p>` : ""}` : ""}
        <button class="btn primary full" data-qadd>${size ? `Adicionar à sacola · ${size}` : "Adicionar à sacola"}</button>
        <ul class="perks">
          <li>Chega até ${delivery()}</li>
          <li>Troca grátis em 30 dias</li>
          ${p.stock ? `<li class="low">Últimas ${p.stock} unidades nesta cor</li>` : ""}
        </ul>
      </div>`;
  };
  body.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.qc) { color = t.dataset.qc; chosenColor[id] = color; draw(); renderGrid(); body.querySelector(`[data-qc="${color}"]`).focus(); }
    if (t.dataset.qs) { size = t.dataset.qs; warn = false; draw(); body.querySelector(`[data-qs="${size}"]`).focus(); }
    if ("qadd" in t.dataset) {
      if (!size) { warn = true; draw(); body.querySelector(".size").focus(); return; }
      addToCart(id, size, color); $("#quick").close();
    }
  };
  draw();
  lastFocus = document.activeElement;
  $("#quick").showModal();
}
$("#quick").addEventListener("close", () => lastFocus?.focus());

function openCart(open) {
  const d = $("#drawer");
  d.classList.toggle("open", open);
  d.setAttribute("aria-hidden", !open);
  d.inert = !open;
  $("#scrim").hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  if (open) { lastFocus = document.activeElement; $("#cartClose").focus(); } else lastFocus?.focus();
}

// ---------- Eventos ----------
document.querySelectorAll(".segment button").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
$("#filters").onclick = (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  filter = b.dataset.filter; renderFilters(); renderGrid();
};
$("#filters").onchange = (e) => { if (e.target.id === "sort") { sort = e.target.value; renderGrid(); } };
$("#grid").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.open) openQuick(b.dataset.open);
  if (b.dataset.sw) { chosenColor[b.dataset.sw] = b.dataset.color; renderGrid(); $(`[data-sw="${b.dataset.sw}"][data-color="${b.dataset.color}"]`).focus(); }
};
$("#lines").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.qty) {
    const l = cart[+b.dataset.qty];
    l.qty += +b.dataset.d;
    if (l.qty <= 0) cart.splice(+b.dataset.qty, 1);
    renderCart();
  }
  if (b.dataset.remove) {
    const [removed] = cart.splice(+b.dataset.remove, 1);
    renderCart();
    toast(`${byId(removed.id).name} removida.`, "Desfazer", () => { cart.push(removed); renderCart(); });
  }
  if (b.dataset.open) { openCart(false); openQuick(b.dataset.open); }
  if ("goShop" in b.dataset) { openCart(false); $("#loja").scrollIntoView(); }
};
$("#cartOpen").onclick = () => openCart(true);
$("#cartClose").onclick = () => openCart(false);
$("#scrim").onclick = () => openCart(false);
$("#quickClose").onclick = () => $("#quick").close();
$("#quick").onclick = (e) => { if (e.target.id === "quick") $("#quick").close(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#drawer").classList.contains("open")) openCart(false); });
$("#checkout").onclick = () => {
  cart = []; renderCart(); openCart(false);
  toast("Pedido confirmado. Você recebe o rastreio por e-mail.");
};
$("#newsForm").onsubmit = (e) => {
  e.preventDefault();
  $("#newsForm").hidden = true;
  $("#newsOk").hidden = false;
};

$("#drawer").inert = true;
renderFilters();
renderGrid();
renderCart();
updateScene();
updateStatement();
}
