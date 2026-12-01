/* Ritmo — loja conceito (academia de dia, pijamas à noite) */

// ---------- Ilustrações de peças (SVG) ----------
const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  return "#" + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join("");
};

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
    ${[80, 110, 140, 170, 200].map((y) => `<circle cx="108" cy="${y}" r="3.5" fill="${shade(c, -40)}"/>`).join("")}
    <path d="M26 48l12 40M174 48l-12 40" stroke="${shade(c, -25)}" stroke-width="4"/>`,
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
    <path d="M44 112c10 8 26 8 36 0M120 112c10 8 26 8 36 0" fill="none" stroke="${shade(c, -40)}" stroke-width="3" stroke-linecap="round"/>
    <path d="M20 104c-14-2-14 18 0 16M180 104c14-2 14 18 0 16" fill="none" stroke="${shade(c, -25)}" stroke-width="4"/>`,
};
const art = (shape, color) =>
  `<svg viewBox="0 0 200 240" role="img" aria-hidden="true"><g stroke="${shade(color, -45)}" stroke-opacity=".35" stroke-width="1.5">${SHAPES[shape](color)}</g></svg>`;

// ---------- Catálogo ----------
const PRODUCTS = [
  // Dia — academia
  { id: "leg-pulse", mode: "dia", type: "Leggings", name: "Legging Pulse", desc: "Cintura alta, compressão leve, bolso lateral", price: 229, shape: "legging", colors: ["#2f3a2f", "#c7633e", "#1f2430"], badge: "Mais vendida" },
  { id: "top-sprint", mode: "dia", type: "Tops", name: "Top Sprint", desc: "Sustentação média, alças cruzadas", price: 149, shape: "top", colors: ["#c7633e", "#e8d7c3", "#2f3a2f"] },
  { id: "tee-breeze", mode: "dia", type: "Camisetas", name: "Camiseta Breeze", desc: "Dry-fit com furos de ventilação", price: 129, shape: "tee", colors: ["#7a8b6f", "#efe7dc", "#1f2430"] },
  { id: "sho-stride", mode: "dia", type: "Shorts", name: "Short Stride 2 em 1", desc: "Bermuda com ciclista interna", price: 169, old: 199, shape: "shorts", colors: ["#1f2430", "#a3b18a"], badge: "-15%" },
  { id: "jac-dawn", mode: "dia", type: "Casacos", name: "Jaqueta Dawn", desc: "Corta-vento leve, dobrável no bolso", price: 349, shape: "jacket", colors: ["#d9b38c", "#2f3a2f"], badge: "Novo" },
  { id: "leg-flare", mode: "dia", type: "Leggings", name: "Flare Studio", desc: "Para pilates e yoga, toque de pele", price: 239, shape: "legging", colors: ["#8a6f9e", "#e8d7c3"] },
  { id: "top-core", mode: "dia", type: "Tops", name: "Top Core", desc: "Alta sustentação para impacto", price: 169, shape: "top", colors: ["#1f2430", "#a3b18a"] },
  { id: "tee-crop", mode: "dia", type: "Camisetas", name: "Cropped Tempo", desc: "Algodão orgânico, corte boxy", price: 119, shape: "tee", colors: ["#c7633e", "#efe7dc"] },
  // Noite — pijamas
  { id: "set-lua", mode: "noite", type: "Conjuntos", name: "Conjunto Lua", desc: "Camisa e calça em modal acetinado", price: 329, shape: "set", colors: ["#9c8fd6", "#e9dfd1", "#3d4a7a"], badge: "Mais vendido" },
  { id: "pjs-nuvem", mode: "noite", type: "Camisas", name: "Camisa Nuvem", desc: "Algodão penteado, botões de madrepérola", price: 179, shape: "pjshirt", colors: ["#e9dfd1", "#b7c4e0"] },
  { id: "pjp-sereno", mode: "noite", type: "Calças", name: "Calça Sereno", desc: "Cós de amarração, bolsos fundos", price: 159, shape: "pjpants", colors: ["#3d4a7a", "#c9a7b5", "#e9dfd1"] },
  { id: "gown-orvalho", mode: "noite", type: "Camisolas", name: "Camisola Orvalho", desc: "Modal fluido, alças reguláveis", price: 199, old: 239, shape: "gown", colors: ["#c9a7b5", "#9c8fd6"], badge: "-17%" },
  { id: "robe-brisa", mode: "noite", type: "Robes", name: "Robe Brisa", desc: "Waffle leve, de banho a café", price: 289, shape: "robe", colors: ["#e9dfd1", "#3d4a7a"], badge: "Novo" },
  { id: "mask-sonho", mode: "noite", type: "Acessórios", name: "Máscara Sonho", desc: "Seda amoreira, bloqueio total de luz", price: 89, shape: "mask", colors: ["#9c8fd6", "#c9a7b5", "#1f2430"] },
  { id: "set-aurora", mode: "noite", type: "Conjuntos", name: "Conjunto Aurora", desc: "Flanela leve para noites frias", price: 299, shape: "set", colors: ["#c9a7b5", "#3d4a7a"] },
  { id: "pjp-cais", mode: "noite", type: "Calças", name: "Calça Cais", desc: "Listrada, malha canelada", price: 149, shape: "pjpants", colors: ["#b7c4e0", "#e9dfd1"] },
];

const COPY = {
  dia: {
    eyebrow: "Coleção Movimento · 06h–18h",
    title: "Feito para suar <em>bonito.</em>",
    lede: "Peças de compressão leve, secagem rápida e cortes que acompanham cada agachamento. Do aquecimento ao último set.",
    flip: "Já é noite? 🌙",
    shopEyebrow: "Agora em Movimento",
    shopTitle: "Para o treino",
    hero: { shape: "legging", color: "#c7633e", t1: "Secagem em 12 min", t2: "★ 4,9 · 2.300 avaliações" },
  },
  noite: {
    eyebrow: "Coleção Descanso · 18h–06h",
    title: "Desacelere com <em>leveza.</em>",
    lede: "Modal, algodão penteado e seda. Costuras planas, nada aperta. O tipo de pijama que faz você ir dormir mais cedo.",
    flip: "Bom dia? ☀️",
    shopEyebrow: "Agora em Descanso",
    shopTitle: "Para dormir",
    hero: { shape: "set", color: "#9c8fd6", t1: "Toque gelado de modal", t2: "★ 4,9 · 1.800 avaliações" },
  },
};

// ---------- Estado ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const hour = new Date().getHours();
let mode = store.get("ritmo-mode", hour >= 18 || hour < 6 ? "noite" : "dia");
let filter = "Todos";
let cart = store.get("ritmo-cart", []);
const chosenColor = {};
const FREE_SHIP = 299;

const $ = (s) => document.querySelector(s);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const byId = (id) => PRODUCTS.find((p) => p.id === id);

// ---------- Render ----------
function renderHero() {
  const c = COPY[mode];
  $("#heroEyebrow").textContent = c.eyebrow;
  $("#heroTitle").innerHTML = c.title;
  $("#heroLede").textContent = c.lede;
  $("#heroFlip").textContent = c.flip;
  $("#shopEyebrow").textContent = c.shopEyebrow;
  $("#shopTitle").textContent = c.shopTitle;
  $("#heroVisual").innerHTML = `<div class="blob"></div>${art(c.hero.shape, c.hero.color)}
    <span class="tag t1">${c.hero.t1}</span><span class="tag t2">${c.hero.t2}</span>`;
}

function renderFilters() {
  const types = ["Todos", ...new Set(PRODUCTS.filter((p) => p.mode === mode).map((p) => p.type))];
  $("#filters").innerHTML = types
    .map((t) => `<button class="chip" role="tab" aria-selected="${t === filter}" data-filter="${t}">${t}</button>`)
    .join("");
}

function renderGrid() {
  const list = PRODUCTS.filter((p) => p.mode === mode && (filter === "Todos" || p.type === filter));
  $("#grid").innerHTML = list
    .map((p, i) => {
      const color = chosenColor[p.id] || p.colors[0];
      return `<article class="card" style="animation-delay:${i * 60}ms">
        <div class="card-frame">
          <button class="card-media" data-open="${p.id}" aria-label="Ver ${p.name}">${art(p.shape, color)}</button>
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
          <button class="quick-add" data-add="${p.id}">Adicionar · tam. M</button>
        </div>
        <div class="card-info">
          <div><h3>${p.name}</h3><p>${p.desc}</p></div>
          <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)}</div>
        </div>
        <div class="swatches">${p.colors
          .map((c) => `<button class="sw" style="background:${c}" aria-label="Cor" aria-pressed="${c === color}" data-sw="${p.id}" data-color="${c}"></button>`)
          .join("")}</div>
      </article>`;
    })
    .join("");
}

function renderCart() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  $("#cartCount").textContent = count;
  $("#subtotal").textContent = brl(subtotal);
  const left = FREE_SHIP - subtotal;
  $("#shipMsg").innerHTML = left > 0 ? `Faltam <b>${brl(left)}</b> para o frete grátis` : "🎉 Você ganhou <b>frete grátis</b>";
  $("#shipBar").style.width = Math.min(100, (subtotal / FREE_SHIP) * 100) + "%";
  $("#checkout").disabled = !count;
  $("#lines").innerHTML = cart.length
    ? cart
        .map((l, i) => {
          const p = byId(l.id);
          return `<li class="line">
            <div class="line-media">${art(p.shape, l.color)}</div>
            <div><h4>${p.name}</h4><small>Tam. ${l.size}</small>
              <div class="qty"><button data-qty="${i}" data-d="-1" aria-label="Diminuir">−</button>${l.qty}<button data-qty="${i}" data-d="1" aria-label="Aumentar">+</button></div>
            </div>
            <strong>${brl(p.price * l.qty)}</strong>
          </li>`;
        })
        .join("")
    : `<li class="empty">Sua sacola está vazia.<br/>Que tal começar pelo ${mode === "dia" ? "treino" : "descanso"}?</li>`;
  store.set("ritmo-cart", cart);
}

function renderAll() {
  document.documentElement.dataset.mode = mode;
  $("#modeSwitch").setAttribute("aria-checked", mode === "noite");
  renderHero();
  renderFilters();
  renderGrid();
  renderCart();
}

// ---------- Ações ----------
function setMode(next) {
  if (next === mode) return;
  document.body.classList.add("swapping");
  setTimeout(() => {
    mode = next;
    filter = "Todos";
    store.set("ritmo-mode", mode);
    renderAll();
    document.body.classList.remove("swapping");
  }, 300);
}

function addToCart(id, size = "M", color) {
  const p = byId(id);
  color = color || chosenColor[id] || p.colors[0];
  const line = cart.find((l) => l.id === id && l.size === size && l.color === color);
  line ? line.qty++ : cart.push({ id, size, color, qty: 1 });
  renderCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`${p.name} (${size}) adicionada à sacola`);
}

let toastT;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

function openQuick(id) {
  const p = byId(id);
  let color = chosenColor[id] || p.colors[0];
  let size = "M";
  const sizes = p.type === "Acessórios" ? ["Único"] : ["PP", "P", "M", "G", "GG"];
  if (!sizes.includes(size)) size = sizes[0];
  const body = $("#quickBody");
  const draw = () => {
    body.innerHTML = `
      <div class="quick-media">${art(p.shape, color)}</div>
      <div class="quick-info">
        <p class="eyebrow">${p.type}</p>
        <h3>${p.name}</h3>
        <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)} <small style="font-weight:400;color:var(--muted)">ou 6x de ${brl(p.price / 6)}</small></div>
        <p>${p.desc}. ${p.mode === "dia" ? "Tecido com 4 vias de elasticidade e proteção UPF 50+." : "Costuras planas, sem etiquetas, lavável na máquina."}</p>
        <span class="label">Cor</span>
        <div class="swatches">${p.colors.map((c) => `<button class="sw" style="background:${c};width:28px;height:28px" aria-pressed="${c === color}" data-qc="${c}" aria-label="Cor"></button>`).join("")}</div>
        <span class="label">Tamanho</span>
        <div class="sizes">${sizes.map((s) => `<button class="size" aria-pressed="${s === size}" data-qs="${s}">${s}</button>`).join("")}</div>
        <button class="btn primary full" data-qadd>Adicionar à sacola · ${brl(p.price)}</button>
      </div>`;
  };
  body.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.qc) { color = t.dataset.qc; chosenColor[id] = color; draw(); renderGrid(); }
    if (t.dataset.qs) { size = t.dataset.qs; draw(); }
    if ("qadd" in t.dataset) { addToCart(id, size, color); $("#quick").close(); }
  };
  draw();
  $("#quick").showModal();
}

function openCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", !open);
  $("#scrim").hidden = !open;
}

// ---------- Eventos ----------
$("#modeSwitch").onclick = () => setMode(mode === "dia" ? "noite" : "dia");
$("#heroFlip").onclick = () => setMode(mode === "dia" ? "noite" : "dia");
document.querySelectorAll("[data-go]").forEach((b) =>
  (b.onclick = () => { setMode(b.dataset.go); $("#loja").scrollIntoView(); })
);

$("#filters").onclick = (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  filter = b.dataset.filter;
  renderFilters();
  renderGrid();
};

$("#grid").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.add) addToCart(b.dataset.add);
  if (b.dataset.open) openQuick(b.dataset.open);
  if (b.dataset.sw) { chosenColor[b.dataset.sw] = b.dataset.color; renderGrid(); }
};

$("#lines").onclick = (e) => {
  const b = e.target.closest("[data-qty]");
  if (!b) return;
  const l = cart[+b.dataset.qty];
  l.qty += +b.dataset.d;
  if (l.qty <= 0) cart.splice(+b.dataset.qty, 1);
  renderCart();
};

$("#cartOpen").onclick = () => openCart(true);
$("#cartClose").onclick = () => openCart(false);
$("#scrim").onclick = () => openCart(false);
$("#quickClose").onclick = () => $("#quick").close();
$("#quick").onclick = (e) => { if (e.target.id === "quick") $("#quick").close(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") openCart(false); });

$("#checkout").onclick = () => {
  cart = [];
  renderCart();
  openCart(false);
  toast(mode === "dia" ? "Pedido confirmado! Bom treino 💪" : "Pedido confirmado! Bons sonhos 🌙");
};

$("#newsForm").onsubmit = (e) => {
  e.preventDefault();
  $("#newsForm").hidden = true;
  $("#newsOk").hidden = false;
};

renderAll();
