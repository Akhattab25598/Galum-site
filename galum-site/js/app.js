/* ==========================================================
   GALUM — shared behaviour: layout, cart, product pages,
   shop filters, checkout and order submission.
   ========================================================== */
document.documentElement.dataset.theme = SITE_CONFIG.theme;

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => `${SITE_CONFIG.currency} ${Number(n).toLocaleString("en-US")}`;
const productById = id => PRODUCTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const CART_KEY = "galum_cart";

/* ---------- Layout ---------- */
function injectChrome() {
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="announce">${esc(SITE_CONFIG.announcement)}</div>
  <header class="site-header">
    <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Menu">&#9776;</button>
    <a class="logo" href="index.html">${esc(SITE_CONFIG.brandName)}</a>
    <nav class="main-nav" id="main-nav">
      <a href="shop.html">Shop</a>
      <a href="shop.html#collections">Collections</a>
      <a href="shop.html?filter=new">New Arrivals</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
    <button class="icon-btn cart-btn" id="open-cart" aria-label="Open bag">Bag <span class="badge" id="cart-count">0</span></button>
  </header>
  <div class="drawer-overlay" id="drawer-overlay"></div>
  <aside class="cart-drawer" id="cart-drawer" aria-hidden="true">
    <div class="drawer-head"><h3>Your bag</h3><button class="icon-btn" id="close-cart" aria-label="Close">✕</button></div>
    <div class="drawer-body" id="cart-lines"></div>
    <div class="drawer-foot">
      <div class="row"><span>Subtotal</span><strong id="cart-subtotal">${money(0)}</strong></div>
      <p class="muted small">Delivery fee is confirmed when we call to confirm your order.</p>
      <a class="btn btn-dark block" href="checkout.html">Checkout</a>
    </div>
  </aside>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div><a class="logo big" href="index.html">${esc(SITE_CONFIG.brandName)}</a><p class="muted small">Premium everyday pieces, designed for the way you move.</p></div>
      <div><h4>Shop</h4><a href="shop.html">All products</a><a href="shop.html?filter=new">New arrivals</a><a href="shop.html#collections">Collections</a></div>
      <div><h4>Help</h4><a href="contact.html">Contact</a><a href="about.html">About</a><a href="checkout.html">Checkout</a></div>
      <div><h4>Reach us</h4><p class="small">${esc(SITE_CONFIG.phone)}</p><p class="small">${esc(SITE_CONFIG.email)}</p></div>
    </div>
    <div class="wrap small muted copy">© ${new Date().getFullYear()} ${esc(SITE_CONFIG.brandName)}. All rights reserved.</div>
  </footer>`);

  $("#menu-toggle").onclick = () => $("#main-nav").classList.toggle("open");
  $("#open-cart").onclick = openCart;
  $("#close-cart").onclick = closeCart;
  $("#drawer-overlay").onclick = closeCart;
}

function openCart()  { $("#cart-drawer").classList.add("open"); $("#drawer-overlay").classList.add("show"); $("#cart-drawer").setAttribute("aria-hidden","false"); renderCart(); }
function closeCart() { $("#cart-drawer").classList.remove("open"); $("#drawer-overlay").classList.remove("show"); $("#cart-drawer").setAttribute("aria-hidden","true"); }

function revealOnScroll() {
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
}

/* ---------- Cart ---------- */
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
function setCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadge(); renderCart(); }
function updateCartBadge() { const n = getCart().reduce((s, l) => s + l.qty, 0); const b = $("#cart-count"); if (b) b.textContent = n; }
function cartTotals() { return getCart().reduce((s, l) => { const p = productById(l.id); return s + (p ? p.price * l.qty : 0); }, 0); }
function lineImage(l) { const p = productById(l.id); const c = p.colors.find(c => c.name === l.color) || p.colors[0]; return c.images[0]; }

function addToCart(id, color, size, qty) {
  const cart = getCart();
  const line = cart.find(l => l.id === id && l.color === color && l.size === size);
  if (line) line.qty += qty; else cart.push({ id, color, size, qty });
  setCart(cart);
  openCart();
}
function changeQty(i, d) { const c = getCart(); c[i].qty = Math.max(1, c[i].qty + d); setCart(c); }
function removeLine(i) { const c = getCart(); c.splice(i, 1); setCart(c); }

function renderCart() {
  const box = $("#cart-lines"); if (!box) return;
  const cart = getCart();
  box.innerHTML = cart.length ? cart.map((l, i) => {
    const p = productById(l.id);
    return `<div class="line">
      <img src="${lineImage(l)}" alt="${esc(p.name)}">
      <div class="line-info">
        <strong>${esc(p.name)}</strong>
        <span class="muted small">${esc(l.color)} · Size ${esc(l.size)}</span>
        <span>${money(p.price)}</span>
        <div class="qty"><button onclick="changeQty(${i},-1)" aria-label="Decrease">−</button><span>${l.qty}</span><button onclick="changeQty(${i},1)" aria-label="Increase">+</button></div>
        <button class="link small" onclick="removeLine(${i})">Remove</button>
      </div></div>`;
  }).join("") : `<p class="muted">Your bag is empty.</p>`;
  $("#cart-subtotal").textContent = money(cartTotals());
}

/* ---------- Product cards ---------- */
function productCard(p) {
  const first = p.colors[0].images[0];
  return `<article class="card reveal">
    <a href="product.html?id=${p.id}" class="card-img">
      <img src="${first}" alt="${esc(p.name)}" loading="lazy">
      ${p.isNew ? '<span class="tag">New</span>' : ""}
    </a>
    <div class="card-body">
      <a href="product.html?id=${p.id}" class="card-name">${esc(p.name)}</a>
      <div class="dots">${p.colors.map(c => `<i style="background:${c.hex}" title="${esc(c.name)}"></i>`).join("")}</div>
      <div class="price">${p.compareAt ? `<s>${money(p.compareAt)}</s> ` : ""}<strong>${money(p.price)}</strong></div>
      <a class="link small" href="product.html?id=${p.id}">Quick view</a>
    </div></article>`;
}

/* ---------- Home ---------- */
function initHome() {
  $("#new-grid").innerHTML  = PRODUCTS.filter(p => p.isNew).slice(0, 4).map(productCard).join("");
  $("#best-grid").innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  $("#newsletter").onsubmit = e => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const list = JSON.parse(localStorage.getItem("galum_newsletter") || "[]");
    if (email) list.push(email);
    localStorage.setItem("galum_newsletter", JSON.stringify(list));
    $("#newsletter-msg").textContent = "Thank you — you're on the list.";
    e.target.reset();
  };
}

/* ---------- Shop ---------- */
function initShop() {
  const params = new URLSearchParams(location.search);
  let filter = params.get("collection") || (params.get("filter") === "new" ? "new" : "all");
  let sort = "default";
  const chips = [["all","All"],["new","New Arrivals"],["rope","Rope Tie"],["stripes","Stripes"],["black","Black Edit"],["print","Print"]];

  function draw() {
    let list = PRODUCTS.filter(p => filter === "all" ? true : filter === "new" ? p.isNew : p.tags.includes(filter));
    if (sort === "low")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    $("#shop-chips").innerHTML = chips.map(([k, l]) => `<button class="chip ${k === filter ? "on" : ""}" data-k="${k}">${l}</button>`).join("");
    $("#shop-grid").innerHTML = list.length ? list.map(productCard).join("") : `<p class="muted">No products in this collection yet.</p>`;
    $("#shop-count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    $$(".chip").forEach(b => b.onclick = () => { filter = b.dataset.k; draw(); revealOnScroll(); });
    revealOnScroll();
  }
  $("#sort").onchange = e => { sort = e.target.value; draw(); };
  draw();
}

/* ---------- Product page ---------- */
function initProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const p = productById(id) || PRODUCTS[0];
  let color = p.colors[0], size = null, qty = 1;
  document.title = `${p.name} | ${SITE_CONFIG.brandName}`;
  const el = $("#product-root");

  function draw() {
    el.innerHTML = `
    <div class="pdp">
      <div class="gallery">
        <div class="thumbs">${color.images.map(src => `<button class="thumb" data-src="${src}"><img src="${src}" alt=""></button>`).join("")}</div>
        <div class="main-img"><img id="main-img" src="${color.images[0]}" alt="${esc(p.name)} — ${esc(color.name)}"></div>
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${esc(p.category)}</p>
        <h1>${esc(p.name)}</h1>
        <div class="price big-price">${p.compareAt ? `<s>${money(p.compareAt)}</s> ` : ""}<strong>${money(p.price)}</strong></div>
        <p class="muted">${esc(p.description)}</p>

        <div class="opt">
          <label>Colour: <span>${esc(color.name)}</span></label>
          <div class="swatches">${p.colors.map((c, i) => `<button class="swatch ${c === color ? "on" : ""}" style="background:${c.hex}" data-ci="${i}" title="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join("")}</div>
        </div>

        <div class="opt">
          <label>Size</label>
          <div class="sizes">${p.sizes.map(s => `<button class="size ${s === size ? "on" : ""}" data-size="${s}">${s}</button>`).join("")}</div>
          <a class="link small" href="#">Size guide (placeholder)</a>
        </div>

        <div class="opt">
          <label>Quantity</label>
          <div class="qty"><button id="q-minus" aria-label="Decrease">−</button><span>${qty}</span><button id="q-plus" aria-label="Increase">+</button></div>
        </div>

        <button class="btn btn-dark block" id="add">Add to bag</button>
        <p class="msg" id="msg"></p>
        <p class="small muted">Availability: PLACEHOLDER — stock is confirmed when we call you to confirm the order.</p>
      </div>
    </div>
    <section class="related">
      <div class="section-head"><h2>You may also like</h2><a class="link" href="shop.html">View all</a></div>
      <div class="grid">${PRODUCTS.filter(x => x.id !== p.id).slice(0, 4).map(productCard).join("")}</div>
    </section>`;

    $$(".swatch").forEach(b => b.onclick = () => { color = p.colors[+b.dataset.ci]; draw(); });
    $$(".size").forEach(b => b.onclick = () => { size = b.dataset.size; draw(); });
    $$(".thumb").forEach(b => b.onclick = () => { $("#main-img").src = b.dataset.src; });
    $("#q-minus").onclick = () => { qty = Math.max(1, qty - 1); draw(); };
    $("#q-plus").onclick  = () => { qty++; draw(); };
    $("#add").onclick = () => {
      if (!size) { $("#msg").textContent = "Please choose a size first."; return; }
      addToCart(p.id, color.name, size, qty);
      $("#msg").textContent = "Added to your bag.";
    };
    revealOnScroll();
  }
  draw();
}

/* ---------- Checkout ---------- */
function initCheckout() {
  $("#gov").innerHTML = `<option value="">Select governorate</option>` + GOVERNORATES.map(g => `<option>${g}</option>`).join("");
  renderSummary();
  $("#checkout-form").onsubmit = e => { e.preventDefault(); submitOrder(e.target); };
}

function renderSummary() {
  const cart = getCart();
  const box = $("#summary");
  if (!cart.length) {
    box.innerHTML = `<p class="muted">Your bag is empty. <a class="link" href="shop.html">Continue shopping</a></p>`;
    $("#checkout-form").hidden = true;
    return;
  }
  box.innerHTML = cart.map(l => {
    const p = productById(l.id);
    return `<div class="sum-line"><span>${esc(p.name)}<br><small class="muted">${esc(l.color)} · Size ${esc(l.size)} · Qty ${l.qty}</small></span><span>${money(p.price * l.qty)}</span></div>`;
  }).join("") + `<div class="sum-line total"><span>Total</span><span>${money(cartTotals())}</span></div>`;
}

async function submitOrder(form) {
  const cart = getCart(); if (!cart.length) return;
  const f = Object.fromEntries(new FormData(form));
  const err = $("#form-error"); err.textContent = "";

  if (!f.fullName || !f.phone || !f.email || !f.gov || !f.city || !f.address) { err.textContent = "Please fill in all required fields."; return; }
  if (!/^(\+?20|0)?1[0125]\d{8}$/.test(f.phone.replace(/[\s-]/g, ""))) { err.textContent = "Please enter a valid Egyptian mobile number."; return; }
  if (!/^\S+@\S+\.\S+$/.test(f.email)) { err.textContent = "Please enter a valid email address."; return; }

  const order = {
    orderNo: "GAL-" + Date.now().toString(36).toUpperCase(),
    createdAt: new Date().toISOString(),
    customer: { fullName: f.fullName, phone: f.phone, email: f.email, governorate: f.gov, city: f.city, address: f.address, instructions: f.notes || "" },
    items: cart.map(l => { const p = productById(l.id); return { productId: p.id, product: p.name, color: l.color, size: l.size, qty: l.qty, unitPrice: p.price, lineTotal: p.price * l.qty }; }),
    total: cartTotals(),
    status: "new"
  };

  const btn = form.querySelector("button[type=submit]"); btn.disabled = true;
  try {
    if (SITE_CONFIG.ordersEndpoint) {
      const r = await fetch(SITE_CONFIG.ordersEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order) });
      if (!r.ok) throw new Error("bad response");
    } else {
      const all = JSON.parse(localStorage.getItem("galum_orders") || "[]");
      all.push(order);
      localStorage.setItem("galum_orders", JSON.stringify(all));
    }
  } catch (e) {
    err.textContent = "We could not send your order. Please try again.";
    btn.disabled = false; return;
  }

  localStorage.removeItem(CART_KEY); updateCartBadge();
  form.hidden = true; $("#summary-wrap").hidden = true;
  $("#confirm").hidden = false;
  $("#confirm-no").textContent = order.orderNo;
  $("#confirm-total").textContent = money(order.total);
  $("#confirm-phone").textContent = f.phone;
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  injectChrome();
  updateCartBadge();
  renderCart();
  const page = document.body.dataset.page;
  ({ home: initHome, shop: initShop, product: initProduct, checkout: initCheckout })[page]?.();
  revealOnScroll();
});
