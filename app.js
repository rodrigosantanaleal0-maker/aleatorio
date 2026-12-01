/* ritmo. Loja conceito: academia de dia, pijamas à noite */
{
// ---------- Cores ----------
const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb2hex = (r) => "#" + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };

// ---------- Catálogo ----------
// Fotos: Pexels (licença gratuita). A primeira cor de cada produto é a que aparece na foto.
const PRODUCTS = [
  { id: "leg-pulse", mode: "dia", type: "Leggings", name: "Legging Pulse", desc: "Cintura alta, compressão leve e bolso lateral", price: 229, colors: [["#3b3f8f", "Índigo"], ["#2b2b2e", "Grafite"], ["#c9b3ff", "Lavanda"]], badge: "Mais vendida", stock: 3, pop: 10 },
  { id: "top-sprint", mode: "dia", type: "Tops", name: "Top Sprint", desc: "Sustentação média, alças finas", price: 149, colors: [["#e7a1c0", "Rosa"], ["#2b2b2e", "Grafite"]], pop: 8 },
  { id: "tee-breeze", mode: "dia", type: "Camisetas", name: "Camiseta Breeze", desc: "Dry-fit leve, gola careca", price: 129, colors: [["#f4f2ee", "Branco"], ["#8fd9d6", "Menta"]], pop: 6 },
  { id: "sho-stride", mode: "dia", type: "Shorts", name: "Short Stride", desc: "Cintura com elástico rosa, sem costura lateral", price: 169, old: 199, colors: [["#2b2b2e", "Preto"], ["#e2679b", "Rosa"]], badge: "-15%", pop: 7 },
  { id: "jac-dawn", mode: "dia", type: "Casacos", name: "Jaqueta Dawn", desc: "Corta-vento com capuz, dobra no próprio bolso", price: 349, colors: [["#2a3550", "Marinho"], ["#d9b38c", "Areia"]], badge: "Novo", pop: 5 },
  { id: "leg-flare", mode: "dia", type: "Leggings", name: "Conjunto Studio", desc: "Top e legging canelados para yoga e pilates", price: 269, colors: [["#d8cfc4", "Areia"], ["#c9b3ff", "Lavanda"]], pop: 4 },
  { id: "top-core", mode: "dia", type: "Tops", name: "Top Core", desc: "Alta sustentação para impacto", price: 169, colors: [["#e9e7e4", "Gelo"], ["#2b2b2e", "Preto"]], stock: 2, pop: 3 },
  { id: "tee-crop", mode: "dia", type: "Camisetas", name: "Cropped Tempo", desc: "Top cropped e jogger no mesmo tom", price: 219, colors: [["#e7b6d6", "Rosa-chiclete"], ["#cdb8ff", "Lavanda"]], pop: 2 },
  { id: "set-lua", mode: "noite", type: "Conjuntos", name: "Conjunto Lua", desc: "Blusa e calça em malha modal", price: 329, colors: [["#e8d3dc", "Rosé"], ["#a8d8ea", "Céu"]], badge: "Mais vendido", pop: 10 },
  { id: "pjs-nuvem", mode: "noite", type: "Camisas", name: "Camisa Nuvem", desc: "Cetim com vivo contrastante", price: 179, colors: [["#9db9e6", "Azul-céu"], ["#f2ede6", "Marfim"]], pop: 6 },
  { id: "pjp-sereno", mode: "noite", type: "Conjuntos", name: "Conjunto Sereno", desc: "Camisa e calça com vivo branco", price: 299, colors: [["#1f1f24", "Noite"], ["#c4b0f2", "Lilás"]], pop: 7 },
  { id: "gown-orvalho", mode: "noite", type: "Camisas", name: "Camisa Orvalho", desc: "Algodão estampado, gola com vivo", price: 199, old: 239, colors: [["#f1ebe3", "Marfim floral"], ["#f5b8c8", "Rosa"]], badge: "-17%", stock: 4, pop: 8 },
  { id: "robe-brisa", mode: "noite", type: "Robes", name: "Robe Brisa", desc: "Atoalhado macio, do banho ao café", price: 289, colors: [["#f6f5f2", "Branco"], ["#e6dcf7", "Lavanda"]], badge: "Novo", pop: 5 },
  { id: "mask-sonho", mode: "noite", type: "Acessórios", name: "Máscara Sonho", desc: "Seda amoreira, bloqueia toda a luz", price: 89, colors: [["#8e9bb5", "Azul-aço"], ["#e9d49a", "Champanhe"]], pop: 9 },
  { id: "set-aurora", mode: "noite", type: "Conjuntos", name: "Conjunto Aurora", desc: "Camisa de cetim com máscara combinando", price: 349, colors: [["#8ea18f", "Sálvia"], ["#f5b8c8", "Rosa"]], pop: 4 },
  { id: "pjp-cais", mode: "noite", type: "Calças", name: "Calça Cais", desc: "Listrada, cós de amarração", price: 149, colors: [["#d6c9a8", "Listrado areia"], ["#a8d8ea", "Listrado céu"]], pop: 3 },
];
const img = (id, alt = "") => `<img src="assets/produtos/${id}.jpg" alt="${alt}" loading="lazy" decoding="async" />`;

const STAGES = [
  { id: "leg-pulse", title: "Acorda o corpo.", text: "Corrida antes do trânsito, com a Legging Pulse." },
  { id: "top-sprint", title: "Treino no intervalo.", text: "Top Sprint: sustenta no burpee, some por baixo da camisa." },
  { id: "jac-dawn", title: "Volta leve pra casa.", text: "Jaqueta Dawn, corta-vento que cabe no bolso." },
  { id: "set-lua", title: "Desliga.", text: "Conjunto Lua em modal. Dormir também é treino." },
];

// ---------- Estado ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let mode = "dia";
let filter = "Todos";
let sort = "pop";
let cart = store.get("ritmo-cart-v3", []);
const chosenColor = {};
const FREE_SHIP = 299;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = (s) => document.querySelector(s);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const colorOf = (p) => chosenColor[p.id] ?? 0;
const sizesOf = (p) => (p.type === "Acessórios" ? ["Único"] : ["PP", "P", "M", "G", "GG"]);
const delivery = () => {
  const d = new Date(); let n = 0;
  while (n < 3) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; }
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
};

// ---------- Abertura ----------
$("#heroA").innerHTML = `<img src="assets/produtos/hero-treino.jpg" alt="" />`;
$("#heroB").innerHTML = `<img src="assets/produtos/hero-sono.jpg" alt="" />`;

// ---------- Cena: o dia em 24 horas ----------
const sceneArt = $("#sceneArt");
sceneArt.innerHTML = STAGES.map((s) => `<div class="stage-item">${img(s.id)}</div>`).join("");
$("#captions").innerHTML = STAGES.map((s) => {
  const p = byId(s.id);
  return `<div class="cap"><h3>${s.title}</h3><p>${s.text} <span class="price">${brl(p.price)}</span></p></div>`;
}).join("");
const skyStops = ["#fff3ea", "#eafcfb", "#fff0e6", "#efe9ff"];
const stageEls = [...sceneArt.children];
const capEls = [...$("#captions").children];
let lastStage = -1;

function updateScene() {
  const r = $("#dia").getBoundingClientRect();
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
stEl.innerHTML = stEl.textContent.split(" ").map((w) => `<span class="w${w === "ritmo." ? " hl" : ""}">${w}</span>`).join(" ");
const words = [...stEl.querySelectorAll(".w")];
function updateStatement() {
  const r = stEl.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
  const lit = Math.round(t * words.length);
  words.forEach((w, k) => w.classList.toggle("lit", k < lit));
}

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
    const ci = colorOf(p);
    return `<article class="card" style="animation-delay:${i * 60}ms">
      <div class="card-frame">
        <button class="card-media" data-open="${p.id}" aria-label="Ver detalhes de ${p.name}">${img(p.id, `${p.name}, cor ${p.colors[0][1]}`)}</button>
        ${p.badge ? `<span class="badge${p.old ? " sale" : ""}">${p.badge}</span>` : ""}
        <button class="quick-add" data-open="${p.id}" aria-label="Escolher tamanho de ${p.name}">+</button>
      </div>
      <div class="card-info">
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)}</div>
      </div>
      <div class="swatch-row">
        <div class="swatches">${p.colors.map(([c, n], k) => `<button class="sw" style="background:${c}" aria-label="${n}" title="${n}" aria-pressed="${k === ci}" data-sw="${p.id}" data-ci="${k}"></button>`).join("")}</div>
        <span class="sw-name">${p.colors[ci][1]}</span>
      </div>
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
      <div class="line-media">${img(p.id)}</div>
      <div><h4>${p.name}</h4><small>${p.colors[l.ci][1]} · Tamanho ${l.size}</small>
        <div class="line-actions">
          <div class="qty"><button data-qty="${i}" data-d="-1" aria-label="Diminuir quantidade">−</button><span>${l.qty}</span><button data-qty="${i}" data-d="1" aria-label="Aumentar quantidade">+</button></div>
          <button class="remove" data-remove="${i}">Remover</button>
        </div>
      </div>
      <strong>${brl(p.price * l.qty)}</strong>
    </li>`;
  }).join("") : `<li class="empty"><b>Sua sacola está vazia.</b><br/>Comece pelo treino ou pelo descanso.<br/><button class="btn ghost" data-go-shop>Ver a loja</button></li>`;
  if (cart.length && left > 0) {
    const inCart = new Set(cart.map((l) => l.id));
    const sug = PRODUCTS.filter((p) => !inCart.has(p.id)).sort((a, b) => Math.abs(a.price - left) - Math.abs(b.price - left))[0];
    if (sug) html += `<li class="suggest"><span>Complete o frete grátis</span>
      <div class="line"><div class="line-media">${img(sug.id)}</div>
      <div><h4>${sug.name}</h4><small>${brl(sug.price)}</small></div>
      <button class="btn ghost small" data-open="${sug.id}">Ver</button></div></li>`;
  }
  $("#lines").innerHTML = html;
  store.set("ritmo-cart-v3", cart);
}

function setMode(next) {
  if (next === mode) return;
  mode = next; filter = "Todos";
  document.querySelectorAll(".segment button").forEach((b) => b.setAttribute("aria-selected", b.dataset.mode === mode));
  $(".segment").classList.toggle("night", mode === "noite");
  renderFilters(); renderGrid();
}

function addToCart(id, size, ci) {
  const p = byId(id);
  const line = cart.find((l) => l.id === id && l.size === size && l.ci === ci);
  line ? line.qty++ : cart.push({ id, size, ci, qty: 1 });
  renderCart();
  const b = $("#cartCount");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(`${p.name}, ${p.colors[ci][1]}, tamanho ${size}, na sacola.`, "Ver sacola", () => openCart(true));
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
  let ci = colorOf(p);
  const sizes = sizesOf(p);
  let size = sizes.length === 1 ? sizes[0] : null;
  let warn = false;
  const body = $("#quickBody");
  const draw = () => {
    body.innerHTML = `
      <div class="quick-media">${img(p.id, `${p.name}, cor ${p.colors[0][1]}`)}<span class="photo-note">Foto na cor ${p.colors[0][1]}</span></div>
      <div class="quick-info">
        <p class="type">${p.mode === "dia" ? "Movimento" : "Descanso"} · ${p.type}</p>
        <h3 id="quickTitle">${p.name}</h3>
        <div class="price">${p.old ? `<s>${brl(p.old)}</s>` : ""}${brl(p.price)} <span class="installment">ou 6x de ${brl(p.price / 6)} sem juros</span></div>
        <p>${p.desc}. ${p.mode === "dia" ? "Elasticidade em 4 vias e proteção UPF 50+." : "Costuras planas, sem etiquetas, pode ir à máquina."}</p>
        <span class="label">Cor: <span class="label-val">${p.colors[ci][1]}</span></span>
        <div class="swatches">${p.colors.map(([c, n], k) => `<button class="sw lg" style="background:${c}" aria-pressed="${k === ci}" data-qc="${k}" aria-label="${n}" title="${n}"></button>`).join("")}</div>
        ${sizes.length > 1 ? `<div class="label-row"><span class="label">Tamanho</span><span class="hint">${p.mode === "dia" ? "Veste justo. Entre dois tamanhos, escolha o maior." : "Modelagem soltinha. Escolha o seu tamanho de sempre."}</span></div>
        <div class="sizes" role="radiogroup" aria-label="Tamanho">${sizes.map((s) => `<button class="size" role="radio" aria-checked="${s === size}" aria-pressed="${s === size}" data-qs="${s}">${s}</button>`).join("")}</div>
        ${warn ? `<p class="warn" role="alert">Escolha um tamanho para continuar.</p>` : ""}` : ""}
        <button class="btn primary full" data-qadd>${size ? `Adicionar à sacola · ${size}` : "Adicionar à sacola"}</button>
        <ul class="perks">
          <li>Chega até ${delivery()}</li>
          <li>Troca grátis em 30 dias</li>
          ${p.stock ? `<li class="low">Últimas ${p.stock} unidades</li>` : ""}
        </ul>
      </div>`;
  };
  body.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.qc) { ci = +t.dataset.qc; chosenColor[id] = ci; draw(); renderGrid(); body.querySelector(`[data-qc="${ci}"]`).focus(); }
    if (t.dataset.qs) { size = t.dataset.qs; warn = false; draw(); body.querySelector(`[data-qs="${size}"]`).focus(); }
    if ("qadd" in t.dataset) {
      if (!size) { warn = true; draw(); body.querySelector(".size").focus(); return; }
      addToCart(id, size, ci); $("#quick").close();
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
  if (b.dataset.sw) { chosenColor[b.dataset.sw] = +b.dataset.ci; renderGrid(); $(`[data-sw="${b.dataset.sw}"][data-ci="${b.dataset.ci}"]`).focus(); }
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
