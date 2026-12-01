/* ritmo. E-commerce de roupas de academia e pijamas (demonstração, sem cobrança) */
{
// ---------- Catálogo ----------
const DEPTS = {
  academia: { name: "Academia", types: ["Leggings", "Tops", "Camisetas", "Shorts", "Casacos"], banner: "hero-treino", line: "Peças que acompanham cada série." },
  pijamas: { name: "Pijamas", types: ["Conjuntos", "Camisas", "Calças", "Robes", "Acessórios"], banner: "hero-sono", line: "Modal, cetim e algodão para desacelerar." },
};
const P = (o) => ({ sizes: ["PP", "P", "M", "G", "GG"], out: [], ...o });
const PRODUCTS = [
  P({ id: "leg-pulse", dept: "academia", type: "Leggings", name: "Legging Pulse", desc: "Cintura alta, compressão leve e bolso lateral para celular.", price: 229, colors: [["#3b3f8f", "Índigo"], ["#2b2b2e", "Grafite"], ["#c9b3ff", "Lavanda"]], badge: "Mais vendida", pop: 10, out: ["PP"] }),
  P({ id: "top-sprint", dept: "academia", type: "Tops", name: "Top Sprint", desc: "Sustentação média, alças finas e bojo removível.", price: 149, colors: [["#e7a1c0", "Rosa"], ["#2b2b2e", "Grafite"]], pop: 8 }),
  P({ id: "tee-breeze", dept: "academia", type: "Camisetas", name: "Camiseta Breeze", desc: "Dry-fit leve com gola careca e caimento reto.", price: 129, colors: [["#f4f2ee", "Branco"], ["#8fd9d6", "Menta"]], pop: 6 }),
  P({ id: "sho-stride", dept: "academia", type: "Shorts", name: "Short Stride", desc: "Cós largo com elástico rosa, sem costura lateral.", price: 169, old: 199, colors: [["#2b2b2e", "Preto"], ["#e2679b", "Rosa"]], badge: "-15%", pop: 7 }),
  P({ id: "jac-dawn", dept: "academia", type: "Casacos", name: "Jaqueta Dawn", desc: "Corta-vento com capuz que dobra no próprio bolso.", price: 349, colors: [["#2a3550", "Marinho"], ["#d9b38c", "Areia"]], badge: "Novo", isNew: true, pop: 5 }),
  P({ id: "leg-flare", dept: "academia", type: "Leggings", name: "Conjunto Studio", desc: "Top e legging canelados para yoga e pilates.", price: 269, colors: [["#d8cfc4", "Areia"], ["#c9b3ff", "Lavanda"]], isNew: true, pop: 4, out: ["GG"] }),
  P({ id: "top-core", dept: "academia", type: "Tops", name: "Top Core", desc: "Alta sustentação para corrida e treinos de impacto.", price: 169, colors: [["#e9e7e4", "Gelo"], ["#2b2b2e", "Preto"]], pop: 3, out: ["PP", "P"] }),
  P({ id: "tee-crop", dept: "academia", type: "Camisetas", name: "Cropped Tempo", desc: "Top cropped e jogger no mesmo tom.", price: 219, colors: [["#e7b6d6", "Rosa-chiclete"], ["#cdb8ff", "Lavanda"]], pop: 2 }),
  P({ id: "set-lua", dept: "pijamas", type: "Conjuntos", name: "Conjunto Lua", desc: "Blusa de manga longa e calça em malha modal.", price: 329, colors: [["#e8d3dc", "Rosé"], ["#a8d8ea", "Céu"]], badge: "Mais vendido", pop: 10 }),
  P({ id: "pjs-nuvem", dept: "pijamas", type: "Camisas", name: "Camisa Nuvem", desc: "Cetim com vivo contrastante e botões forrados.", price: 179, colors: [["#9db9e6", "Azul-céu"], ["#f2ede6", "Marfim"]], pop: 6 }),
  P({ id: "pjp-sereno", dept: "pijamas", type: "Conjuntos", name: "Conjunto Sereno", desc: "Camisa e calça com vivo branco.", price: 299, colors: [["#1f1f24", "Noite"], ["#c4b0f2", "Lilás"]], pop: 7 }),
  P({ id: "gown-orvalho", dept: "pijamas", type: "Camisas", name: "Camisa Orvalho", desc: "Algodão estampado com gola de vivo.", price: 199, old: 239, colors: [["#f1ebe3", "Marfim floral"], ["#f5b8c8", "Rosa"]], badge: "-17%", pop: 8, out: ["G", "GG"] }),
  P({ id: "robe-brisa", dept: "pijamas", type: "Robes", name: "Robe Brisa", desc: "Atoalhado macio com faixa, do banho ao café.", price: 289, colors: [["#f6f5f2", "Branco"], ["#e6dcf7", "Lavanda"]], sizes: ["P", "M", "G"], badge: "Novo", isNew: true, pop: 5 }),
  P({ id: "mask-sonho", dept: "pijamas", type: "Acessórios", name: "Máscara Sonho", desc: "Seda amoreira com elástico forrado, bloqueia toda a luz.", price: 89, colors: [["#8e9bb5", "Azul-aço"], ["#e9d49a", "Champanhe"]], sizes: ["Único"], pop: 9 }),
  P({ id: "set-aurora", dept: "pijamas", type: "Conjuntos", name: "Conjunto Aurora", desc: "Camisa de cetim com máscara combinando.", price: 349, colors: [["#8ea18f", "Sálvia"], ["#f5b8c8", "Rosa"]], isNew: true, pop: 4 }),
  P({ id: "pjp-cais", dept: "pijamas", type: "Calças", name: "Calça Cais", desc: "Listrada, com cós de amarração e bolsos.", price: 149, colors: [["#d6c9a8", "Listrado areia"], ["#a8d8ea", "Listrado céu"]], pop: 3 }),
];
const DETAILS = {
  academia: { comp: "78% poliamida reciclada, 22% elastano", care: "Lavar à mão ou na máquina em ciclo delicado, água fria. Não usar amaciante nem secadora.", fit: "Veste justo. Entre dois tamanhos, escolha o maior." },
  pijamas: { comp: "95% modal, 5% elastano (malha) ou 100% poliéster acetinado (cetim)", care: "Lavar na máquina em ciclo delicado, dentro de saco de lavagem. Secar à sombra.", fit: "Modelagem soltinha. Escolha o seu tamanho de sempre." },
};
const SIZE_TABLE = [["PP", "76–80", "60–64", "84–88"], ["P", "84–88", "66–70", "90–94"], ["M", "90–94", "72–76", "96–100"], ["G", "96–100", "78–82", "102–106"], ["GG", "102–108", "84–90", "108–114"]];

// ---------- Utilidades ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const pix = (v) => v * 0.95;
const img = (id, alt = "", eager = false) => `<img src="assets/produtos/${id}.jpg" alt="${esc(alt)}" ${eager ? "" : 'loading="lazy"'} decoding="async" />`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const addBusinessDays = (n) => {
  const d = new Date(); let k = 0;
  while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) k++; }
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
};

// ---------- Estado ----------
const S = {
  cart: store.get("ritmo-ec-cart", []),
  favs: store.get("ritmo-ec-favs", []),
  orders: store.get("ritmo-ec-orders", []),
  cep: store.get("ritmo-ec-cep", ""),
  ship: store.get("ritmo-ec-ship", "eco"),
  coupon: store.get("ritmo-ec-coupon", ""),
  query: "",
  filters: null,
};
const save = () => {
  store.set("ritmo-ec-cart", S.cart); store.set("ritmo-ec-favs", S.favs); store.set("ritmo-ec-orders", S.orders);
  store.set("ritmo-ec-cep", S.cep); store.set("ritmo-ec-ship", S.ship); store.set("ritmo-ec-coupon", S.coupon);
};
const COUPONS = { RITMO10: { pct: 10, label: "10% na primeira compra" } };
const FREE_SHIP = 299;

function totals() {
  const items = S.cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = S.cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  const c = COUPONS[S.coupon];
  const discount = c ? Math.round(subtotal * c.pct) / 100 : 0;
  const q = quote(S.cep, subtotal - discount);
  const opt = q && (q.find((o) => o.id === S.ship) || q[0]);
  const shipping = opt ? opt.price : 0;
  const goods = subtotal - discount;
  return { items, subtotal, discount, shipping, opt, total: goods + shipping, pixTotal: pix(goods) + shipping, goods };
}

// Frete simulado por região do CEP
function quote(cep, goods) {
  const d = (cep || "").replace(/\D/g, "");
  if (d.length !== 8) return null;
  const r = +d[0];
  const far = r >= 6 && r <= 7 ? 3 : r >= 4 ? 2 : r <= 3 ? 0 : 1;
  const free = goods >= FREE_SHIP;
  return [
    { id: "eco", name: "Econômica", days: 4 + far, price: free ? 0 : 19.9 + far * 3 },
    { id: "exp", name: "Expressa", days: 1 + Math.ceil(far / 2), price: 34.9 + far * 5 },
  ];
}
const cepMask = (v) => v.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");

// ---------- Componentes ----------
const heart = (id) => {
  const on = S.favs.includes(id);
  return `<button class="fav${on ? " on" : ""}" data-fav="${id}" aria-pressed="${on}" aria-label="${on ? "Remover dos" : "Adicionar aos"} favoritos">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>`;
};
const priceBlock = (p, big = false) => `
  <div class="price${big ? " big" : ""}">
    ${p.old ? `<s>${brl(p.old)}</s>` : ""}<strong>${brl(p.price)}</strong>
  </div>
  <div class="pix">${brl(pix(p.price))} no Pix <span>ou 6x de ${brl(p.price / 6)}</span></div>`;

const card = (p) => `
  <article class="card">
    <a class="card-media" href="#produto-${p.id}" aria-label="${esc(p.name)}">
      ${img(p.id, `${p.name}, cor ${p.colors[0][1]}`)}
      ${p.badge ? `<span class="badge${p.old ? " sale" : ""}">${p.badge}</span>` : ""}
    </a>
    ${heart(p.id)}
    <a class="card-info" href="#produto-${p.id}">
      <span class="card-type">${p.type}</span>
      <h3>${esc(p.name)}</h3>
      ${priceBlock(p)}
      <span class="dots" aria-label="${p.colors.length} cores">${p.colors.map(([c]) => `<i style="background:${c}"></i>`).join("")}<em>${p.colors.length} ${p.colors.length > 1 ? "cores" : "cor"}</em></span>
    </a>
  </article>`;

const crumbs = (items) => `<nav class="crumbs" aria-label="Você está em"><a href="#inicio">Início</a>${items.map(([t, h]) => `<span>/</span>${h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`}`).join("")}</nav>`;

// ---------- Páginas ----------
function pageHome() {
  const best = [...PRODUCTS].sort((a, b) => b.pop - a.pop).slice(0, 8);
  const sale = PRODUCTS.filter((p) => p.old);
  const news = PRODUCTS.filter((p) => p.isNew);
  const shortcuts = [["Leggings", "leg-pulse"], ["Tops", "top-sprint"], ["Camisetas", "tee-breeze"], ["Shorts", "sho-stride"], ["Casacos", "jac-dawn"], ["Conjuntos", "set-lua"], ["Camisas", "pjs-nuvem"], ["Calças", "pjp-cais"], ["Robes", "robe-brisa"], ["Acessórios", "mask-sonho"]];
  const topic = ([t, id], clone) => {
    const n = PRODUCTS.filter((p) => p.type === t).length;
    return `<a class="topic" href="#categoria-${slug(t)}" ${clone ? 'aria-hidden="true" tabindex="-1"' : ""} draggable="false"><span class="topic-img">${img(id)}</span><b>${t}</b><small>${n} ${n === 1 ? "produto" : "produtos"}</small></a>`;
  };
  return `
  <section class="banners wrap">
    ${Object.entries(DEPTS).map(([k, d]) => `
      <a class="banner ${k}" href="#categoria-${k}">
        ${img(d.banner, "", true)}
        <div class="banner-copy">
          <span>${k === "academia" ? "Coleção Movimento" : "Coleção Descanso"}</span>
          <h2>${d.name}</h2>
          <p>${d.line}</p>
          <b class="btn light">Comprar ${d.name.toLowerCase()}</b>
        </div>
      </a>`).join("")}
  </section>
  <section class="wrap topics" aria-roledescription="carrossel" aria-label="Categorias">
    <div class="block-head topics-head">
      <h2>Compre por categoria</h2>
      <div class="topics-ctrl">
        <button class="car-btn" data-mq="-1" aria-label="Categorias anteriores"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
        <button class="car-btn" data-mq-pause aria-label="Pausar animação" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" class="i-pause"><path d="M9 5v14M15 5v14"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" class="i-play"><path d="M8 5v14l11-7z"/></svg></button>
        <button class="car-btn" data-mq="1" aria-label="Próximas categorias"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
      </div>
    </div>
    <div class="marquee" id="marquee">
      <div class="marquee-track" id="marqueeTrack">${shortcuts.map((s) => topic(s)).join("")}${shortcuts.map((s) => topic(s, true)).join("")}</div>
    </div>
  </section>
  <section class="wrap block">
    <div class="block-head"><h2>Mais vendidos</h2><a href="#categoria-todos">Ver tudo</a></div>
    <div class="grid">${best.map(card).join("")}</div>
  </section>
  <section class="promo wrap">
    <div>
      <h2>Primeira compra? <em>10% off.</em></h2>
      <p>Use o cupom <b>RITMO10</b> na sacola. Vale para todo o site e soma com o desconto do Pix.</p>
    </div>
    <a class="btn primary" href="#promocoes">Ver promoções</a>
  </section>
  <section class="wrap block">
    <div class="block-head"><h2>Novidades</h2><a href="#novidades">Ver tudo</a></div>
    <div class="grid">${news.map(card).join("")}</div>
  </section>
  <section class="wrap block">
    <div class="block-head"><h2>Em promoção</h2><a href="#promocoes">Ver tudo</a></div>
    <div class="grid">${sale.map(card).join("")}</div>
  </section>
  <section class="perks-bar wrap">
    <div><b>Frete grátis</b><span>acima de R$ 299</span></div>
    <div><b>5% off no Pix</b><span>desconto na hora</span></div>
    <div><b>6x sem juros</b><span>no cartão</span></div>
    <div><b>Troca grátis</b><span>em até 30 dias</span></div>
  </section>`;
}

function listing(title, base, crumbList, lead = "") {
  if (!S.filters || S.filters.key !== title) S.filters = { key: title, types: [], sizes: [], price: "", promo: false, sort: "pop" };
  const F = S.filters;
  const types = [...new Set(base.map((p) => p.type))];
  const sizes = ["PP", "P", "M", "G", "GG"].filter((s) => base.some((p) => p.sizes.includes(s)));
  let list = base.filter((p) =>
    (!F.types.length || F.types.includes(p.type)) &&
    (!F.sizes.length || F.sizes.some((s) => p.sizes.includes(s) && !p.out.includes(s))) &&
    (!F.promo || p.old) &&
    (!F.price || (F.price === "a" ? p.price <= 150 : F.price === "b" ? p.price > 150 && p.price <= 250 : p.price > 250)));
  list.sort((a, b) => F.sort === "asc" ? a.price - b.price : F.sort === "desc" ? b.price - a.price : F.sort === "new" ? (b.isNew | 0) - (a.isNew | 0) : b.pop - a.pop);
  const active = F.types.length + F.sizes.length + (F.price ? 1 : 0) + (F.promo ? 1 : 0);
  const filtersHtml = `
    ${types.length > 1 ? `<fieldset><legend>Categoria</legend>${types.map((t) => `<label class="check"><input type="checkbox" data-f="types" value="${t}" ${F.types.includes(t) ? "checked" : ""}/> ${t} <small>${base.filter((p) => p.type === t).length}</small></label>`).join("")}</fieldset>` : ""}
    ${sizes.length > 1 ? `<fieldset><legend>Tamanho disponível</legend><div class="size-chips">${sizes.map((s) => `<label class="chip-check"><input type="checkbox" data-f="sizes" value="${s}" ${F.sizes.includes(s) ? "checked" : ""}/><span>${s}</span></label>`).join("")}</div></fieldset>` : ""}
    <fieldset><legend>Preço</legend>${[["", "Todos"], ["a", "Até R$ 150"], ["b", "R$ 150 a R$ 250"], ["c", "Acima de R$ 250"]].map(([v, t]) => `<label class="check"><input type="radio" name="price" data-f="price" value="${v}" ${F.price === v ? "checked" : ""}/> ${t}</label>`).join("")}</fieldset>
    <fieldset><legend>Ofertas</legend><label class="check"><input type="checkbox" data-f="promo" ${F.promo ? "checked" : ""}/> Só em promoção</label></fieldset>
    ${active ? `<button class="link-btn" data-clear>Limpar filtros (${active})</button>` : ""}`;
  return `
  <div class="wrap">
    ${crumbs(crumbList)}
    <div class="list-head">
      <div><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div>
    </div>
    <div class="list-layout">
      <aside class="filters" id="filters" aria-label="Filtros">${filtersHtml}</aside>
      <div>
        <div class="toolbar">
          <button class="btn ghost small filter-toggle" data-open-filters>Filtrar${active ? ` (${active})` : ""}</button>
          <span class="result-count">${list.length} ${list.length === 1 ? "produto" : "produtos"}</span>
          <label class="sort"><span class="sr-only">Ordenar por</span><select data-sort>
            ${[["pop", "Mais vendidos"], ["new", "Novidades"], ["asc", "Menor preço"], ["desc", "Maior preço"]].map(([v, t]) => `<option value="${v}" ${F.sort === v ? "selected" : ""}>${t}</option>`).join("")}
          </select></label>
        </div>
        ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty-state"><h2>Nenhum produto com esses filtros</h2><p>Tente tirar um filtro ou buscar outro tamanho.</p><button class="btn primary" data-clear>Limpar filtros</button></div>`}
      </div>
    </div>
  </div>`;
}

function pageProduct(id) {
  const p = byId(id);
  if (!p) return pageNotFound();
  const st = (S.pdp = S.pdp && S.pdp.id === id ? S.pdp : { id, ci: 0, size: p.sizes.length === 1 ? p.sizes[0] : null, qty: 1, warn: false });
  const D = DETAILS[p.dept];
  const related = PRODUCTS.filter((x) => x.dept === p.dept && x.id !== p.id).sort((a, b) => (b.type === p.type) - (a.type === p.type) || b.pop - a.pop).slice(0, 4);
  const q = quote(S.cep, p.price * st.qty);
  return `
  <div class="wrap">
    ${crumbs([[DEPTS[p.dept].name, `#categoria-${p.dept}`], [p.type, `#categoria-${slug(p.type)}`], [esc(p.name)]])}
    <div class="pdp">
      <div class="pdp-media">
        <div class="zoom" id="zoom">${img(p.id, `${p.name}, cor ${p.colors[0][1]}`, true)}</div>
        ${p.badge ? `<span class="badge${p.old ? " sale" : ""}">${p.badge}</span>` : ""}
        <span class="photo-note">Foto na cor ${p.colors[0][1]}</span>
      </div>
      <div class="pdp-info">
        <span class="card-type">${DEPTS[p.dept].name} · ${p.type}</span>
        <div class="pdp-title"><h1>${esc(p.name)}</h1>${heart(p.id)}</div>
        <p class="ref">Ref. ${p.id.toUpperCase()}</p>
        ${priceBlock(p, true)}
        <p class="pdp-desc">${p.desc}</p>

        <div class="opt">
          <span class="label">Cor: <b>${p.colors[st.ci][1]}</b></span>
          <div class="swatches">${p.colors.map(([c, n], k) => `<button class="sw" style="background:${c}" data-ci="${k}" aria-pressed="${k === st.ci}" aria-label="${n}" title="${n}"></button>`).join("")}</div>
        </div>

        <div class="opt">
          <div class="label-row"><span class="label">Tamanho${st.size ? `: <b>${st.size}</b>` : ""}</span>${p.sizes.length > 1 ? `<button class="link-btn" data-size-guide>Tabela de medidas</button>` : ""}</div>
          <div class="sizes" role="radiogroup" aria-label="Tamanho">
            ${p.sizes.map((s) => { const out = p.out.includes(s); return `<button class="size${out ? " out" : ""}" role="radio" aria-checked="${s === st.size}" data-size="${s}" ${out ? 'aria-disabled="true" title="Esgotado"' : ""}>${s}</button>`; }).join("")}
          </div>
          ${p.sizes.length > 1 ? `<p class="hint">${D.fit}${p.out.length ? ` Esgotado: ${p.out.join(", ")}.` : ""}</p>` : ""}
          ${st.warn ? `<p class="warn" role="alert">Escolha um tamanho para continuar.</p>` : ""}
        </div>

        <div class="buy-row">
          <div class="qty" aria-label="Quantidade"><button data-pq="-1" aria-label="Diminuir">−</button><span>${st.qty}</span><button data-pq="1" aria-label="Aumentar">+</button></div>
          <button class="btn primary grow" data-add>Adicionar à sacola</button>
        </div>
        <button class="btn ghost full" data-buy>Comprar agora</button>

        <form class="cep-box" data-cep-form>
          <label for="cepPdp" class="label">Calcular frete</label>
          <div class="cep-row"><input id="cepPdp" inputmode="numeric" placeholder="00000-000" value="${cepMask(S.cep)}" maxlength="9" autocomplete="postal-code" /><button class="btn ghost small" type="submit">Calcular</button></div>
          ${q ? `<ul class="ship-list">${q.map((o) => `<li><span>${o.name} · até ${addBusinessDays(o.days)}</span><b>${o.price ? brl(o.price) : "Grátis"}</b></li>`).join("")}</ul>` : S.cep ? `<p class="warn">CEP inválido. Use 8 números.</p>` : ""}
        </form>

        <div class="accordions">
          <details open><summary>Detalhes</summary><p>${p.desc} ${p.dept === "academia" ? "Elasticidade em 4 vias, secagem rápida e proteção UPF 50+." : "Costuras planas e informações estampadas no lugar da etiqueta."}</p></details>
          <details><summary>Composição e cuidados</summary><p><b>Composição:</b> ${D.comp}.</p><p>${D.care}</p></details>
          <details><summary>Entrega e trocas</summary><p>Enviamos em até 1 dia útil. Frete grátis acima de R$ 299. A primeira troca é grátis em até 30 dias após o recebimento.</p></details>
        </div>
      </div>
    </div>

    <section class="block">
      <div class="block-head"><h2>Você também pode gostar</h2></div>
      <div class="grid">${related.map(card).join("")}</div>
    </section>
  </div>`;
}

function cartLines(compact = false) {
  return S.cart.map((l, i) => {
    const p = byId(l.id);
    return `<li class="line">
      <a class="line-media" href="#produto-${p.id}">${img(p.id)}</a>
      <div class="line-info">
        <a href="#produto-${p.id}"><h3>${esc(p.name)}</h3></a>
        <small>${p.colors[l.ci][1]} · Tamanho ${l.size}</small>
        <div class="line-actions">
          <div class="qty small"><button data-q="${i}" data-d="-1" aria-label="Diminuir">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Aumentar">+</button></div>
          <button class="link-btn" data-remove="${i}">Remover</button>
          ${!compact && !S.favs.includes(p.id) ? `<button class="link-btn" data-move-fav="${i}">Mover para favoritos</button>` : ""}
        </div>
      </div>
      <strong class="line-price">${brl(p.price * l.qty)}</strong>
    </li>`;
  }).join("");
}

function summary(T, withCta) {
  const left = FREE_SHIP - T.goods;
  return `
  <div class="summary">
    <h2>Resumo</h2>
    ${T.items ? `<div class="ship-meter"><p>${left > 0 ? `Faltam <b>${brl(left)}</b> para o frete grátis` : "Você ganhou <b>frete grátis</b> na entrega econômica"}</p><div class="bar"><span style="width:${Math.min(100, (T.goods / FREE_SHIP) * 100)}%"></span></div></div>` : ""}
    <dl>
      <div><dt>Subtotal (${T.items} ${T.items === 1 ? "item" : "itens"})</dt><dd>${brl(T.subtotal)}</dd></div>
      ${T.discount ? `<div class="disc"><dt>Cupom ${S.coupon}</dt><dd>− ${brl(T.discount)}</dd></div>` : ""}
      <div><dt>Frete${T.opt ? ` (${T.opt.name})` : ""}</dt><dd>${T.opt ? (T.shipping ? brl(T.shipping) : "Grátis") : "Informe o CEP"}</dd></div>
      <div class="total"><dt>Total</dt><dd>${brl(T.total)}</dd></div>
    </dl>
    <p class="pix-total">ou <b>${brl(T.pixTotal)}</b> no Pix (5% off nos produtos)</p>
    ${withCta ? `<a class="btn primary full${T.items ? "" : " disabled"}" href="#checkout" ${T.items ? "" : 'aria-disabled="true"'}>Finalizar compra</a><a class="btn ghost full" href="#inicio">Continuar comprando</a>` : ""}
  </div>`;
}

function pageCart() {
  const T = totals();
  if (!S.cart.length) return `<div class="wrap">${crumbs([["Sacola"]])}<div class="empty-state big"><h1>Sua sacola está vazia</h1><p>Veja as peças mais vendidas de academia e pijamas.</p><div class="row"><a class="btn primary" href="#categoria-academia">Academia</a><a class="btn ghost" href="#categoria-pijamas">Pijamas</a></div></div></div>`;
  const q = quote(S.cep, T.goods);
  return `
  <div class="wrap">
    ${crumbs([["Sacola"]])}
    <h1 class="page-title">Sacola</h1>
    <div class="cart-layout">
      <div>
        <ul class="lines">${cartLines()}</ul>
        <div class="cart-tools">
          <form class="tool" data-coupon-form>
            <label class="label" for="coupon">Cupom de desconto</label>
            ${S.coupon ? `<div class="applied"><span><b>${S.coupon}</b> · ${COUPONS[S.coupon].label}</span><button type="button" class="link-btn" data-remove-coupon>Remover</button></div>`
              : `<div class="cep-row"><input id="coupon" placeholder="Ex.: RITMO10" autocomplete="off" /><button class="btn ghost small" type="submit">Aplicar</button></div><p class="warn" id="couponErr" hidden>Cupom inválido ou expirado.</p>`}
          </form>
          <form class="tool" data-cep-form>
            <label class="label" for="cepCart">Frete e prazo</label>
            <div class="cep-row"><input id="cepCart" inputmode="numeric" placeholder="00000-000" value="${cepMask(S.cep)}" maxlength="9" autocomplete="postal-code" /><button class="btn ghost small" type="submit">Calcular</button></div>
            ${q ? `<div class="ship-options">${q.map((o) => `<label class="radio-card"><input type="radio" name="ship" value="${o.id}" ${(T.opt && T.opt.id === o.id) ? "checked" : ""} data-ship /><span><b>${o.name}</b> até ${addBusinessDays(o.days)}</span><b>${o.price ? brl(o.price) : "Grátis"}</b></label>`).join("")}</div>` : S.cep ? `<p class="warn">CEP inválido. Use 8 números.</p>` : ""}
          </form>
        </div>
      </div>
      <aside class="sticky">${summary(T, true)}</aside>
    </div>
  </div>`;
}

function pageCheckout() {
  if (!S.cart.length) { location.hash = "#sacola"; return ""; }
  const T = totals();
  const f = (S.form = S.form || store.get("ritmo-ec-form", { pay: "pix", inst: "1" }));
  const q = quote(S.cep, T.goods);
  const field = (id, label, attrs = "", wide = "") => `<div class="field ${wide}"><label for="${id}">${label}</label><input id="${id}" name="${id}" value="${esc(f[id] || "")}" ${attrs} /><p class="err" id="${id}-err"></p></div>`;
  return `
  <div class="wrap">
    ${crumbs([["Sacola", "#sacola"], ["Checkout"]])}
    <h1 class="page-title">Finalizar compra</h1>
    <p class="demo-note">Demonstração: nenhum valor é cobrado e nenhum dado sai do seu navegador.</p>
    <div class="cart-layout">
      <form class="checkout" id="checkoutForm" novalidate>
        <section class="step"><h2><span>1</span>Contato</h2>
          <div class="fields">
            ${field("email", "E-mail", 'type="email" autocomplete="email" required', "wide")}
            ${field("nome", "Nome completo", 'autocomplete="name" required')}
            ${field("tel", "Celular", 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(00) 00000-0000" required')}
          </div>
        </section>
        <section class="step"><h2><span>2</span>Entrega</h2>
          <div class="fields">
            <div class="field"><label for="cepCo">CEP</label><input id="cepCo" name="cep" inputmode="numeric" placeholder="00000-000" maxlength="9" value="${cepMask(S.cep)}" autocomplete="postal-code" required /><p class="err" id="cep-err"></p></div>
            <div class="field"></div>
            ${field("rua", "Rua", 'autocomplete="address-line1" required', "wide")}
            ${field("num", "Número", 'inputmode="numeric" required')}
            ${field("comp", "Complemento (opcional)", 'autocomplete="address-line2"')}
            ${field("bairro", "Bairro", "required")}
            ${field("cidade", "Cidade", 'autocomplete="address-level2" required')}
            ${field("uf", "Estado (UF)", 'maxlength="2" autocomplete="address-level1" placeholder="BA" required')}
          </div>
          <div class="ship-options" id="shipOpts">${q ? q.map((o) => `<label class="radio-card"><input type="radio" name="ship" value="${o.id}" ${T.opt && T.opt.id === o.id ? "checked" : ""} data-ship /><span><b>${o.name}</b> até ${addBusinessDays(o.days)}</span><b>${o.price ? brl(o.price) : "Grátis"}</b></label>`).join("") : `<p class="hint">Informe o CEP para ver as opções de entrega.</p>`}</div>
        </section>
        <section class="step"><h2><span>3</span>Pagamento</h2>
          <div class="pay-options">
            <label class="radio-card"><input type="radio" name="pay" value="pix" ${f.pay === "pix" ? "checked" : ""} /><span><b>Pix</b> 5% off, aprovação na hora</span><b>${brl(T.pixTotal)}</b></label>
            <label class="radio-card"><input type="radio" name="pay" value="card" ${f.pay === "card" ? "checked" : ""} /><span><b>Cartão de crédito</b> até 6x sem juros</span><b>${brl(T.total)}</b></label>
            <label class="radio-card"><input type="radio" name="pay" value="boleto" ${f.pay === "boleto" ? "checked" : ""} /><span><b>Boleto</b> vence em 2 dias úteis</span><b>${brl(T.total)}</b></label>
          </div>
          ${f.pay === "card" ? `<div class="field"><label for="inst">Parcelas</label><select id="inst" name="inst">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${String(n) === String(f.inst) ? "selected" : ""}>${n}x de ${brl(T.total / n)} sem juros</option>`).join("")}</select></div>
          <p class="hint">Nesta demonstração os dados do cartão não são pedidos.</p>` : ""}
        </section>
        <button class="btn primary full big-btn" type="submit">${f.pay === "pix" ? `Pagar ${brl(T.pixTotal)} com Pix` : f.pay === "card" ? `Pagar ${brl(T.total)}` : `Gerar boleto de ${brl(T.total)}`}</button>
      </form>
      <aside class="sticky">
        <div class="summary"><h2>Seu pedido</h2><ul class="mini-lines">${S.cart.map((l) => { const p = byId(l.id); return `<li>${img(p.id)}<div><b>${esc(p.name)}</b><small>${p.colors[l.ci][1]} · ${l.size} · ${l.qty}x</small></div><span>${brl(p.price * l.qty)}</span></li>`; }).join("")}</ul></div>
        ${summary(T, false)}
      </aside>
    </div>
  </div>`;
}

function pageOrder(id) {
  const o = S.orders.find((x) => x.id === id);
  if (!o) return pageNotFound();
  const pay = { pix: "Pix", card: `Cartão em ${o.inst}x`, boleto: "Boleto" }[o.pay];
  return `
  <div class="wrap narrow">
    <div class="confirm">
      <div class="check-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></div>
      <h1>Pedido confirmado</h1>
      <p>Obrigado, ${esc(o.nome.split(" ")[0])}. O pedido <b>${o.id}</b> foi recebido e o resumo vai para <b>${esc(o.email)}</b>.</p>
      ${o.pay === "pix" ? `<div class="pix-box"><b>Pix de demonstração</b><code>00020126RITMO${o.id}DEMO5204000053039865802BR</code><small>Em uma loja real, este é o código para copiar e pagar. Aqui nada é cobrado.</small></div>` : ""}
      <dl class="order-dl">
        <div><dt>Entrega</dt><dd>${o.ship} até ${o.eta}<br/><small>${esc(o.addr)}</small></dd></div>
        <div><dt>Pagamento</dt><dd>${pay}</dd></div>
        <div><dt>Total</dt><dd>${brl(o.total)}</dd></div>
      </dl>
      <ul class="mini-lines">${o.lines.map((l) => { const p = byId(l.id); return `<li>${img(p.id)}<div><b>${esc(p.name)}</b><small>${p.colors[l.ci][1]} · ${l.size} · ${l.qty}x</small></div><span>${brl(p.price * l.qty)}</span></li>`; }).join("")}</ul>
      <a class="btn primary" href="#inicio">Voltar à loja</a>
    </div>
  </div>`;
}

function pageFavs() {
  const list = S.favs.map(byId).filter(Boolean);
  return `<div class="wrap">${crumbs([["Favoritos"]])}<h1 class="page-title">Favoritos</h1>
    ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty-state big"><h2>Nenhum favorito ainda</h2><p>Toque no coração de um produto para guardá-lo aqui.</p><a class="btn primary" href="#inicio">Ver produtos</a></div>`}</div>`;
}

function pageHelp() {
  return `<div class="wrap narrow">${crumbs([["Ajuda"]])}<h1 class="page-title">Ajuda</h1>
    <div class="accordions">
      <details open><summary>Trocas e devoluções</summary><p>A primeira troca é grátis em até 30 dias após o recebimento. A peça precisa estar sem uso e com a embalagem. Devolução com reembolso em até 7 dias, como prevê o Código de Defesa do Consumidor.</p></details>
      <details><summary>Prazos de entrega</summary><p>Postamos em até 1 dia útil. A entrega econômica leva de 4 a 7 dias úteis e a expressa de 1 a 3, conforme a região. Calcule o prazo pelo CEP na página do produto ou na sacola.</p></details>
      <details><summary>Guia de tamanhos</summary>${sizeTable()}</details>
      <details><summary>Formas de pagamento</summary><p>Pix com 5% de desconto, cartão de crédito em até 6x sem juros e boleto.</p></details>
    </div></div>`;
}

const sizeTable = () => `<div class="scroll"><table class="size-table"><thead><tr><th>Tamanho</th><th>Busto (cm)</th><th>Cintura (cm)</th><th>Quadril (cm)</th></tr></thead><tbody>${SIZE_TABLE.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const pageNotFound = () => `<div class="wrap"><div class="empty-state big"><h1>Página não encontrada</h1><p>O link pode ter mudado.</p><a class="btn primary" href="#inicio">Ir para a loja</a></div></div>`;


// ---------- Carrossel de categorias (loop contínuo) ----------
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let MQ = null;
function initMarquee() {
  const wrap = $("#marquee"), track = $("#marqueeTrack");
  if (!wrap) { MQ = null; return; }
  const m = MQ = { x: 0, speed: 38, hover: false, focus: false, drag: false, user: reduceMotion, inView: true, tween: null, moved: 0, last: performance.now() };
  const half = () => track.scrollWidth / 2;
  const step = () => { const a = track.children[0], b = track.children[1]; return a && b ? b.offsetLeft - a.offsetLeft : 160; };
  const paused = () => m.hover || m.focus || m.drag || m.user || !m.inView || document.hidden;
  const syncPauseBtn = () => { const b = $("[data-mq-pause]"); if (!b) return; b.setAttribute("aria-pressed", m.user); b.setAttribute("aria-label", m.user ? "Retomar animação" : "Pausar animação"); b.classList.toggle("is-paused", m.user); };
  syncPauseBtn();
  const frame = (now) => {
    if (MQ !== m || !track.isConnected) return;
    const dt = Math.min(64, now - m.last) / 1000; m.last = now;
    if (m.tween) {
      const k = Math.min(1, (now - m.tween.t0) / 450), e = 1 - (1 - k) ** 3;
      m.x = m.tween.from + (m.tween.to - m.tween.from) * e;
      if (k >= 1) m.tween = null;
    } else if (!paused()) m.x += m.speed * dt;
    const h = half();
    if (h > 0) { m.x = ((m.x % h) + h) % h; }
    track.style.transform = `translate3d(${-m.x}px,0,0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  m.nudge = (dir) => { const from = m.x; m.tween = { from, to: from + dir * step(), t0: performance.now() }; };
  m.toggle = () => { m.user = !m.user; syncPauseBtn(); };
  wrap.addEventListener("mouseenter", () => (m.hover = true));
  wrap.addEventListener("mouseleave", () => (m.hover = false));
  wrap.addEventListener("focusin", (e) => {
    m.focus = true;
    const r = e.target.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    if (r.left < w.left + 16 || r.right > w.right - 16) m.x += r.left - w.left - 32;
  });
  wrap.addEventListener("focusout", () => (m.focus = false));
  new IntersectionObserver(([en]) => (m.inView = en.isIntersecting)).observe(wrap);
  // Arrastar com mouse ou dedo
  let sx = 0, sxx = 0;
  wrap.addEventListener("pointerdown", (e) => { if (e.button) return; m.drag = true; m.moved = 0; sx = e.clientX; sxx = m.x; m.tween = null; });
  wrap.addEventListener("pointermove", (e) => {
    if (!m.drag) return;
    const dx = e.clientX - sx; m.moved = Math.max(m.moved, Math.abs(dx));
    if (m.moved > 6) { if (!wrap.hasPointerCapture(e.pointerId)) { wrap.setPointerCapture(e.pointerId); wrap.classList.add("dragging"); } m.x = sxx - dx; }
  });
  const end = () => { m.drag = false; wrap.classList.remove("dragging"); };
  wrap.addEventListener("pointerup", end); wrap.addEventListener("pointercancel", end);
  wrap.addEventListener("click", (e) => { if (m.moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  // Teclado: ao focar um item escondido à direita, traz para a vista
  wrap.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); m.nudge(1); } if (e.key === "ArrowLeft") { e.preventDefault(); m.nudge(-1); } });
}

// ---------- Roteador ----------
function route() {
  const h = (location.hash || "#inicio").slice(1);
  const app = $("#app");
  let html, nav = "";
  if (h === "inicio" || h === "") html = pageHome();
  else if (h.startsWith("categoria-")) {
    const k = h.slice(10);
    if (DEPTS[k]) { html = listing(DEPTS[k].name, PRODUCTS.filter((p) => p.dept === k), [[DEPTS[k].name]], DEPTS[k].line); nav = k; }
    else if (k === "todos") html = listing("Todos os produtos", PRODUCTS, [["Todos os produtos"]]);
    else {
      const t = Object.values(DEPTS).flatMap((d) => d.types).find((t) => slug(t) === k);
      const dk = t && Object.keys(DEPTS).find((d) => DEPTS[d].types.includes(t));
      html = t ? listing(t, PRODUCTS.filter((p) => p.type === t), [[DEPTS[dk].name, `#categoria-${dk}`], [t]]) : pageNotFound();
      nav = dk || "";
    }
  }
  else if (h === "promocoes") { html = listing("Promoções", PRODUCTS.filter((p) => p.old), [["Promoções"]], "Preços reduzidos por tempo limitado."); nav = "promocoes"; }
  else if (h === "novidades") { html = listing("Novidades", PRODUCTS.filter((p) => p.isNew), [["Novidades"]], "Acabaram de chegar."); nav = "novidades"; }
  else if (h === "busca") {
    const q = slug(S.query.trim());
    const res = PRODUCTS.filter((p) => slug(`${p.name} ${p.type} ${p.desc} ${DEPTS[p.dept].name} ${p.colors.map((c) => c[1]).join(" ")}`).includes(q));
    S.filters = null;
    html = q && res.length ? listing(`Resultados para “${esc(S.query)}”`, res, [["Busca"]]) : `<div class="wrap">${crumbs([["Busca"]])}<div class="empty-state big"><h1>Nada encontrado${q ? ` para “${esc(S.query)}”` : ""}</h1><p>Tente “legging”, “pijama”, “top” ou uma cor, como “rosa”.</p><a class="btn primary" href="#categoria-todos">Ver todos os produtos</a></div></div>`;
  }
  else if (h.startsWith("produto-")) { html = pageProduct(h.slice(8)); const p = byId(h.slice(8)); nav = p ? p.dept : ""; }
  else if (h === "sacola") html = pageCart();
  else if (h === "checkout") html = pageCheckout();
  else if (h.startsWith("pedido-")) html = pageOrder(h.slice(7));
  else if (h === "favoritos") html = pageFavs();
  else if (h === "ajuda") html = pageHelp();
  else html = pageNotFound();
  app.innerHTML = html;
  initMarquee();
  renderNav(nav);
  renderBadges();
}
function go() {
  S.pdp = null;
  $("#toast").classList.remove("show");
  route();
  scrollTo(0, 0);
  $("#app").focus({ preventScroll: true });
  closeDrawer();
}
addEventListener("hashchange", go);

function renderNav(active) {
  $("#catnav").innerHTML = [
    ...Object.entries(DEPTS).map(([k, d]) => `<div class="nav-group"><a href="#categoria-${k}" class="${active === k ? "on" : ""}">${d.name}</a><div class="nav-sub">${d.types.map((t) => `<a href="#categoria-${slug(t)}">${t}</a>`).join("")}</div></div>`),
    `<a href="#novidades" class="${active === "novidades" ? "on" : ""}">Novidades</a>`,
    `<a href="#promocoes" class="sale-link ${active === "promocoes" ? "on" : ""}">Promoções</a>`,
  ].join("");
}
function renderBadges() {
  const n = S.cart.reduce((s, l) => s + l.qty, 0);
  const c = $("#cartCount"); c.hidden = !n; c.textContent = n;
  $("#cartBtn").setAttribute("aria-label", `Abrir sacola, ${n} ${n === 1 ? "item" : "itens"}`);
  const f = $("#favCount"); f.hidden = !S.favs.length; f.textContent = S.favs.length;
}

// ---------- Sacola lateral ----------
let lastFocus;
function renderDrawer() {
  const T = totals();
  $("#drawerBody").innerHTML = S.cart.length ? `
    <ul class="lines compact">${cartLines(true)}</ul>
    <div class="drawer-foot">
      <div class="ship-meter"><p>${FREE_SHIP - T.goods > 0 ? `Faltam <b>${brl(FREE_SHIP - T.goods)}</b> para o frete grátis` : "Você ganhou <b>frete grátis</b>"}</p><div class="bar"><span style="width:${Math.min(100, (T.goods / FREE_SHIP) * 100)}%"></span></div></div>
      <div class="drawer-total"><span>Subtotal</span><b>${brl(T.subtotal)}</b></div>
      <a class="btn primary full" href="#checkout">Finalizar compra</a>
      <a class="btn ghost full" href="#sacola">Ver sacola</a>
    </div>` : `<div class="empty-state"><h3>Sua sacola está vazia</h3><a class="btn primary" href="#inicio">Ver produtos</a></div>`;
}
function openDrawer() {
  renderDrawer();
  lastFocus = document.activeElement;
  $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#drawer").inert = false;
  $("#scrim").hidden = false; document.body.style.overflow = "hidden";
  $("#drawerClose").focus();
}
function closeDrawer() {
  if (!$("#drawer").classList.contains("open")) return;
  $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); $("#drawer").inert = true;
  $("#scrim").hidden = true; document.body.style.overflow = "";
  lastFocus?.focus?.();
}

let toastT;
function toast(msg, action, fn) {
  const t = $("#toast");
  t.innerHTML = `<span></span>${action ? `<button>${action}</button>` : ""}`;
  t.firstChild.textContent = msg;
  if (action) t.querySelector("button").onclick = () => { t.classList.remove("show"); fn(); };
  t.classList.add("show"); clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 4000);
}

function refresh() { save(); const y = scrollY; route(); scrollTo(0, y); if ($("#drawer").classList.contains("open")) renderDrawer(); }

function addToCart(id, ci, size, qty = 1) {
  const l = S.cart.find((x) => x.id === id && x.ci === ci && x.size === size);
  l ? (l.qty += qty) : S.cart.push({ id, ci, size, qty });
  save(); renderBadges();
}

function openModal(html) { $("#modalBody").innerHTML = html; $("#modal").showModal(); }

// ---------- Eventos ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("button, a");
  if (!b) return;
  const d = b.dataset;
  if (b.tagName === "A" && b.getAttribute("href") === location.hash) closeDrawer();
  if (d.mq && MQ) { MQ.nudge(+d.mq); return; }
  if ("mqPause" in d && MQ) { MQ.toggle(); return; }
  if (d.fav) {
    e.preventDefault();
    const i = S.favs.indexOf(d.fav);
    i >= 0 ? S.favs.splice(i, 1) : S.favs.push(d.fav);
    toast(i >= 0 ? "Removido dos favoritos." : "Salvo nos favoritos.", i >= 0 ? null : "Ver favoritos", () => (location.hash = "#favoritos"));
    refresh(); return;
  }
  if ("clear" in d) { S.filters = { ...S.filters, types: [], sizes: [], price: "", promo: false }; refresh(); return; }
  if ("openFilters" in d) { $("#filters").classList.toggle("open"); b.setAttribute("aria-expanded", $("#filters").classList.contains("open")); return; }
  if (d.ci !== undefined && S.pdp) { S.pdp.ci = +d.ci; refresh(); return; }
  if (d.size && S.pdp) {
    if (b.classList.contains("out")) { toast(`Tamanho ${d.size} esgotado nesta peça.`); return; }
    S.pdp.size = d.size; S.pdp.warn = false; refresh(); $(`[data-size="${d.size}"]`)?.focus(); return;
  }
  if (d.pq && S.pdp) { S.pdp.qty = Math.max(1, Math.min(10, S.pdp.qty + +d.pq)); refresh(); return; }
  if (("add" in d || "buy" in d) && S.pdp) {
    const st = S.pdp, p = byId(st.id);
    if (!st.size) { st.warn = true; refresh(); $(".size:not(.out)")?.focus(); return; }
    addToCart(p.id, st.ci, st.size, st.qty);
    if ("buy" in d) { location.hash = "#checkout"; return; }
    openDrawer();
    toast(`${p.name} (${p.colors[st.ci][1]}, ${st.size}) adicionada.`);
    return;
  }
  if ("sizeGuide" in d) { openModal(`<h2>Tabela de medidas</h2><p class="hint">Medidas do corpo, em centímetros.</p>${sizeTable()}`); return; }
  if (d.q !== undefined) {
    const l = S.cart[+d.q]; l.qty = Math.max(0, Math.min(10, l.qty + +d.d));
    if (!l.qty) S.cart.splice(+d.q, 1);
    refresh(); return;
  }
  if (d.remove !== undefined) {
    const [r] = S.cart.splice(+d.remove, 1);
    refresh(); toast(`${byId(r.id).name} removida.`, "Desfazer", () => { S.cart.splice(+d.remove, 0, r); refresh(); });
    return;
  }
  if (d.moveFav !== undefined) {
    const [r] = S.cart.splice(+d.moveFav, 1);
    if (!S.favs.includes(r.id)) S.favs.push(r.id);
    refresh(); toast(`${byId(r.id).name} foi para os favoritos.`); return;
  }
  if ("removeCoupon" in d) { S.coupon = ""; refresh(); return; }
  if (b.classList.contains("disabled")) { e.preventDefault(); return; }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.f && S.filters) {
    const F = S.filters, k = t.dataset.f;
    if (k === "price") F.price = t.value;
    else if (k === "promo") F.promo = t.checked;
    else { const arr = F[k]; t.checked ? arr.push(t.value) : arr.splice(arr.indexOf(t.value), 1); }
    const open = $("#filters").classList.contains("open");
    refresh(); if (open) $("#filters").classList.add("open");
    return;
  }
  if (t.dataset.sort !== undefined && S.filters) { S.filters.sort = t.value; refresh(); return; }
  if (t.dataset.ship !== undefined) { S.ship = t.value; refresh(); return; }
  if (t.form && t.form.id === "checkoutForm") {
    S.form[t.name] = t.value; store.set("ritmo-ec-form", S.form);
    if (t.name === "pay" || t.name === "inst") refresh();
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (/^cep/.test(t.id)) t.value = cepMask(t.value);
  if (t.id === "tel") t.value = t.value.replace(/\D/g, "").slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d{1,4})$/, "$1-$2");
  if (t.id === "uf") t.value = t.value.toUpperCase().replace(/[^A-Z]/g, "");
  if (t.form && t.form.id === "checkoutForm" && t.name !== "cep") { S.form[t.name] = t.value; store.set("ritmo-ec-form", S.form); const er = $(`#${t.name}-err`); if (er) er.textContent = ""; t.removeAttribute("aria-invalid"); }
  if (t.id === "cepCo" && t.value.replace(/\D/g, "").length === 8) { S.cep = t.value; refresh(); $("#cepCo").focus(); }
});

document.addEventListener("submit", (e) => {
  const f = e.target;
  e.preventDefault();
  if (f.id === "searchForm") { S.query = $("#searchInput").value; S.filters = null; location.hash === "#busca" ? route() : (location.hash = "#busca"); return; }
  if ("cepForm" in f.dataset) { S.cep = f.querySelector("input").value; refresh(); return; }
  if ("couponForm" in f.dataset) {
    const v = $("#coupon").value.trim().toUpperCase();
    if (COUPONS[v]) { S.coupon = v; refresh(); toast(`Cupom ${v} aplicado.`); }
    else { $("#couponErr").hidden = false; $("#coupon").setAttribute("aria-invalid", "true"); $("#coupon").focus(); }
    return;
  }
  if (f.id === "checkoutForm") placeOrder(f);
});

function placeOrder(form) {
  const v = Object.fromEntries(new FormData(form));
  const errs = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "")) errs.email = "Informe um e-mail válido.";
  if ((v.nome || "").trim().split(/\s+/).length < 2) errs.nome = "Informe nome e sobrenome.";
  if ((v.tel || "").replace(/\D/g, "").length < 10) errs.tel = "Informe o celular com DDD.";
  if ((v.cep || "").replace(/\D/g, "").length !== 8) errs.cep = "Informe um CEP com 8 números.";
  for (const [k, m] of [["rua", "Informe a rua."], ["num", "Informe o número."], ["bairro", "Informe o bairro."], ["cidade", "Informe a cidade."]]) if (!(v[k] || "").trim()) errs[k] = m;
  if (!/^[A-Z]{2}$/.test(v.uf || "")) errs.uf = "Use a sigla, como BA.";
  $$(".err", form).forEach((el) => (el.textContent = ""));
  $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
  const keys = Object.keys(errs);
  if (keys.length) {
    keys.forEach((k) => { $(`#${k}-err`).textContent = errs[k]; const inp = form.elements[k]; inp?.setAttribute("aria-invalid", "true"); inp?.setAttribute("aria-describedby", `${k}-err`); });
    form.elements[keys[0]]?.focus();
    toast("Confira os campos destacados.");
    return;
  }
  const T = totals();
  const pay = v.pay || "pix";
  const id = "RT" + String(Math.floor(100000 + Math.random() * 900000));
  S.orders.unshift({
    id, email: v.email, nome: v.nome, pay, inst: v.inst || 1,
    total: pay === "pix" ? T.pixTotal : T.total, ship: T.opt.name, eta: addBusinessDays(T.opt.days),
    addr: `${v.rua}, ${v.num}${v.comp ? `, ${v.comp}` : ""} · ${v.bairro} · ${v.cidade}/${v.uf} · ${cepMask(v.cep)}`,
    lines: S.cart.map((l) => ({ ...l })),
  });
  S.cart = []; S.coupon = ""; S.form = null; store.set("ritmo-ec-form", null);
  save(); renderBadges();
  location.hash = `#pedido-${id}`;
}

// Zoom na foto do produto
document.addEventListener("mousemove", (e) => {
  const z = e.target.closest("#zoom");
  if (!z) return;
  const r = z.getBoundingClientRect();
  z.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
  z.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
});

$("#cartBtn").onclick = openDrawer;
$("#drawerClose").onclick = closeDrawer;
$("#scrim").onclick = closeDrawer;
$("#modalClose").onclick = () => $("#modal").close();
$("#modal").onclick = (e) => { if (e.target.id === "modal") $("#modal").close(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); $("#filters")?.classList.remove("open"); } });

$("#drawer").inert = true;
route();
}
