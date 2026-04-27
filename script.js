// ── PRODUKTE ──
const products = [
  { id:1,  name:"Die Heilmittel zur Geduld gegen das Uebel der Geschoepfe", author:"Ibn Taymiyyah", cat:"books", price:7.99,  desc:"Eine tiefgruendige Abhandlung ueber Geduld und den Umgang mit den Pruefungen durch andere Menschen.", emoji:"📖", badge:"" },
  { id:2,  name:"An-Nawawi's vierzig Hadithe", author:"Imam Abu Zakariyya an-Nawawi", cat:"books", price:14.99, desc:"Die beruehmten vierzig Hadithe mit Notizfeldern zum Lernen und Reflektieren.", emoji:"📗", badge:"Mit Notizfeldern" },
  { id:3,  name:"Mittel zum Erreichen eines gluecklichen Familienlebens", author:"Sheikh Ruhayli", cat:"books", price:13.99, desc:"Praktische islamische Anleitung fuer ein harmonisches und glueckliches Familienleben.", emoji:"📘", badge:"" },
  { id:4,  name:"Die essenziellen Unterrichte fuer die muslimische Gemeinschaft", author:"Sheikh Ibn Baz", cat:"books", price:8.99,  desc:"Grundlegende Unterrichte des grossen Gelehrten Sheikh Ibn Baz fuer jeden Muslim.", emoji:"📙", badge:"" },
  { id:5,  name:"Die drei fundamentalen Grundlagen und ihre Beweise", author:"Muhammad ibn Abdulwahab", cat:"books", price:8.99,  desc:"Das klassische Grundlagenwerk ueber Tauhid, Islam und Iman mit ausfuehrlichen Beweisen.", emoji:"📕", badge:"" },
  { id:6,  name:"Kitab-ut Tauhid (Das Buch des Monotheismus)", author:"Muhammad Ibn Abd-il Wahhab", cat:"books", price:27.99, desc:"Das beruehmte Werk ueber den islamischen Monotheismus — ein Standardwerk jedes Studenten.", emoji:"📚", badge:"Klassiker" },
  { id:7,  name:"Erlaeuterung der Beschreibung des Gebets des Propheten von Al-Albani", author:"Scheich Sulayman Ar-Ruhayli", cat:"books", price:12.99, desc:"Detaillierte Erlaeuterung des prophetischen Gebets basierend auf Al-Albanis Zusammenfassung.", emoji:"📖", badge:"" },
  { id:8,  name:"Al-'Umdah fil-Ahkam | Taschenformat", author:"Verlag Dar Al-Mirath An-Nabawi", cat:"books", price:7.99,  desc:"Die wichtigsten Hadithe zu den islamischen Rechtsurteilen im praktischen Taschenformat.", emoji:"📗", badge:"Taschenformat" },
  { id:9,  name:"Erlaeuterung der Gedichtsammlung der Rechtsgrundsa etze des As-Sa'di", author:"Scheich Sulayman Ar-Ruhayli", cat:"books", price:12.99, desc:"Ausfuehrliche Erlaeuterung der beruehmten Qawa'id-Sammlung des Gelehrten Abdurrahman As-Sa'di.", emoji:"📘", badge:"" },
  { id:10, name:"Erlaeuterung der Abhandlung ueber Usul al-Fiqh des As-Sa'di", author:"Scheich Sulayman Ar-Ruhayli", cat:"books", price:12.99, desc:"Erlaeuterung der feinen Abhandlung ueber die wichtigsten Grundlagen der islamischen Rechtswissenschaft.", emoji:"📙", badge:"" },
  { id:11, name:"Misk Al Abyad", author:"", cat:"misk", price:19.90, desc:"Reines weisses Moschus aus Saudi-Arabien", emoji:"🌿", badge:"Neu" },
  { id:12, name:"Oud Al Mansurah", author:"", cat:"misk", price:45.00, desc:"Exklusives Oud-Parfum, 30ml", emoji:"✨", badge:"Exklusiv" },
  { id:13, name:"Amber Rose Oil", author:"", cat:"misk", price:22.50, desc:"Orientalisches Duftoil, langhaltend", emoji:"🌹", badge:"" },
  { id:14, name:"Miswak Classic", author:"", cat:"miswak", price:3.90, desc:"Naturbelassener Arak-Ast, 20cm", emoji:"🌱", badge:"" },
  { id:15, name:"Miswak Set (5er)", author:"", cat:"miswak", price:12.90, desc:"5 Miswak-Aeste im Vorteilspack", emoji:"🌿", badge:"Sparset" },
  { id:16, name:"Abaya Classic Black", author:"", cat:"abayas", price:69.90, desc:"Elegante schwarze Abaya, Crepe-Stoff", emoji:"👗", badge:"" },
  { id:17, name:"Abaya Embroidered", author:"", cat:"abayas", price:89.90, desc:"Mit goldener Stickerei, Premium-Qualitaet", emoji:"✨", badge:"Neu" },
  { id:18, name:"Gebetsmatte Mekka", author:"", cat:"prayer", price:29.90, desc:"Hochwertige Gebetsmatte mit Kompass", emoji:"🕌", badge:"" },
  { id:19, name:"Tasbih Rosenholz", author:"", cat:"prayer", price:14.90, desc:"99er Tasbih aus echtem Rosenholz", emoji:"📿", badge:"" },
  { id:20, name:"Islamisches Geschenkset", author:"", cat:"gifts", price:49.90, desc:"Tasbih, Miswak, Misk und Buch im Set", emoji:"🎁", badge:"Beliebt" },
  { id:21, name:"Kinder-Set Islami", author:"", cat:"gifts", price:34.90, desc:"Lernbuch, Tasbih und Gebetsmatte fuer Kinder", emoji:"🌙", badge:"" },
];

let cart = [];

// ── RENDER PRODUKTE ──
function renderProducts(filter) {
  const grid = document.getElementById("productsGrid");
  const filtered = filter === "all" ? products : products.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card reveal" style="transition-delay:${i * 0.05}s">
      <div class="product-card__img">
        <span class="product-card__img-placeholder">${p.emoji}</span>
        ${p.author ? `<span class="product-card__author">${p.author}</span>` : ""}
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-card__info">
        <p class="product-card__cat">${catLabel(p.cat)}</p>
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${p.price.toFixed(2).replace(".",",")} &euro;</span>
          <button class="product-card__btn" onclick="addToCart(${p.id})">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join("");
  observeReveal();
}

function catLabel(cat) {
  return { books:"Buecher", misk:"Misk & Parfum", miswak:"Miswak", abayas:"Abayas", prayer:"Gebet", gifts:"Geschenke" }[cat] || cat;
}

function filterProducts(filter) {
  document.querySelectorAll(".filter-tab").forEach(btn => {
    const map = { all:"Alle", books:"Buecher", misk:"Misk", miswak:"Miswak", abayas:"Abayas", prayer:"Gebet", gifts:"Geschenke" };
    btn.classList.toggle("active", btn.textContent.trim() === (map[filter] || filter));
  });
  const grid = document.getElementById("productsGrid");
  grid.style.opacity = "0";
  grid.style.transform = "translateY(16px)";
  setTimeout(() => {
    renderProducts(filter);
    grid.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    grid.style.opacity = "1";
    grid.style.transform = "translateY(0)";
  }, 250);
  setTimeout(() => document.getElementById("featured").scrollIntoView({ behavior: "smooth" }), 50);
}

// ── WARENKORB ──
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  updateCartUI();
  showToast(p.name.substring(0, 38) + "... hinzugefuegt");
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";

  const items = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");
  if (cart.length === 0) {
    items.innerHTML = '<p class="cart-empty">Dein Warenkorb ist leer.</p>';
    footer.style.display = "none";
  } else {
    items.innerHTML = cart.map(i => `
      <div class="cart-item">
        <div class="cart-item__img">${i.emoji}</div>
        <div class="cart-item__info">
          <p class="cart-item__name">${i.name.substring(0,42)}${i.name.length>42?"...":""} ${i.qty>1?"x"+i.qty:""}</p>
          <p class="cart-item__price">${(i.price*i.qty).toFixed(2).replace(".",",")} EUR</p>
        </div>
        <button class="cart-item__remove" onclick="removeFromCart(${i.id})">&#10005;</button>
      </div>
    `).join("");
    footer.style.display = "block";
    document.getElementById("cartTotal").textContent = total.toFixed(2).replace(".",",") + " EUR";
  }
}

function toggleCart() {
  const s = document.getElementById("cartSidebar");
  const o = document.getElementById("cartOverlay");
  s.classList.toggle("active"); o.classList.toggle("active");
  document.body.style.overflow = s.classList.contains("active") ? "hidden" : "";
}

function toggleSearch() {
  const bar = document.getElementById("searchBar");
  bar.classList.toggle("active");
  if (bar.classList.contains("active")) document.getElementById("searchInput").focus();
}

function performSearch() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) return;
  const matched = products.filter(p => p.name.toLowerCase().includes(q) || p.author.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  const grid = document.getElementById("productsGrid");
  setTimeout(() => {
    grid.innerHTML = matched.length === 0
      ? `<p style="color:var(--text-muted);padding:2rem;grid-column:1/-1">Keine Ergebnisse fuer "${q}"</p>`
      : matched.map((p,i) => `
        <div class="product-card reveal" style="transition-delay:${i*0.05}s">
          <div class="product-card__img">
            <span class="product-card__img-placeholder">${p.emoji}</span>
            ${p.author?`<span class="product-card__author">${p.author}</span>`:""}
            ${p.badge?`<span class="product-card__badge">${p.badge}</span>`:""}
          </div>
          <div class="product-card__info">
            <p class="product-card__cat">${catLabel(p.cat)}</p>
            <h3 class="product-card__name">${p.name}</h3>
            <p class="product-card__desc">${p.desc}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${p.price.toFixed(2).replace(".",",")} &euro;</span>
              <button class="product-card__btn" onclick="addToCart(${p.id})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></button>
            </div>
          </div>
        </div>
      `).join("");
    observeReveal();
  }, 300);
}

function toggleMenu() { document.getElementById("navLinks").classList.toggle("open"); }
function subscribeNewsletter(e) { e.preventDefault(); showToast("Danke! Du hast den Newsletter abonniert."); e.target.reset(); }
function sendMessage(e) { e.preventDefault(); showToast("Nachricht gesendet! Wir melden uns bald."); e.target.reset(); }

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
}

// ── SCROLL REVEAL (Intersection Observer) ──
function observeReveal() {
  const els = document.querySelectorAll(".reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

// ── COUNTER ANIMATION ──
function animateCounter(el, target, suffix) {
  let start = 0;
  const duration = 1800;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + (progress === 1 ? suffix : "");
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const stats = document.querySelectorAll(".about__stat-num[data-target]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target);
        const suffix = e.target.parentElement.querySelector("span:last-child").textContent.startsWith("%") ? "+" : "+";
        animateCounter(e.target, target, suffix);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
}

// ── FLOATING PARTICLES ──
function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      --dur: ${4 + Math.random() * 8}s;
      --delay: ${Math.random() * 6}s;
      --drift: ${(Math.random() - 0.5) * 80}px;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.3 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ── STICKY HEADER ──
window.addEventListener("scroll", () => {
  document.getElementById("header").classList.toggle("scrolled", window.scrollY > 50);
});

// ── INIT ──
renderProducts("all");
observeReveal();
initCounters();
initParticles();