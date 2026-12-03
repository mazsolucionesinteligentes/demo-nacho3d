// Catálogo, ficha técnica, cotizador y contacto. Sin innerHTML con datos: todo con textContent/DOM.
{

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
const wa = (texto) => `https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(texto)}`;
// carrusel deslizable (swipe en celu, flechas y puntos en compu, avance solo cada 4 s)
const carrusel = (fotos, nombre, clase) => {
  const caja = el("div", "carrusel"), pista = el("div", "car-pista"), puntos = el("div", "car-puntos");
  fotos.forEach((src, i) => {
    const im = document.createElement("img"); im.src = src; im.alt = `${nombre} ${i + 1}`; im.loading = "lazy"; im.className = clase; pista.appendChild(im);
    const pt = el("button", "car-punto" + (i ? "" : " on")); pt.type = "button"; pt.setAttribute("aria-label", `Foto ${i + 1}`);
    pt.addEventListener("click", () => ir(i)); puntos.appendChild(pt);
  });
  const ir = (i) => { const n = fotos.length; pista.scrollTo({ left: ((i % n + n) % n) * pista.clientWidth, behavior: "smooth" }); };
  const actual = () => Math.round(pista.scrollLeft / Math.max(1, pista.clientWidth));
  const flecha = (cls, txt, d) => { const b = el("button", "car-btn " + cls, txt); b.type = "button"; b.setAttribute("aria-label", d > 0 ? "Siguiente" : "Anterior"); b.addEventListener("click", () => ir(actual() + d)); return b; };
  pista.addEventListener("scroll", () => { const a = actual(); puntos.querySelectorAll(".car-punto").forEach((x, i) => x.classList.toggle("on", i === a)); }, { passive: true });
  let quieto = false; caja.addEventListener("pointerenter", () => { quieto = true; }); caja.addEventListener("pointerleave", () => { quieto = false; });
  pista.addEventListener("touchstart", () => { quieto = true; }, { passive: true });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!quieto && caja.isConnected && pista.clientWidth) ir(actual() + 1); }, 4000);
  caja.append(pista, flecha("prev", "‹", -1), flecha("next", "›", 1), puntos); return caja;
};

// modo de imágenes del catálogo: "real" (fotos) o "pixel" (dibujos pixel art)
let modoImg = "real";
const usaFoto = (p) => modoImg === "real" && !!(p.foto || (p.fotos && p.fotos.length));
const imagen = (p, clase) => {
  if (modoImg === "real" && p.fotos && p.fotos.length) return carrusel(p.fotos, p.nombre, clase);
  if (usaFoto(p)) { const i = document.createElement("img"); i.src = p.foto; i.alt = p.nombre; i.loading = "lazy"; i.className = clase; return i; }
  if (p.arte) { const i = document.createElement("img"); i.src = p.arte; i.alt = p.nombre; i.loading = "lazy"; i.className = clase + " arte"; return i; }
  if (!p.foto) return sprite(p.sprite);
  const i = document.createElement("img"); i.src = p.foto; i.alt = p.nombre; i.loading = "lazy"; i.className = clase; return i;
};
const desde = (p) => { const v = p.tamanos.map((t) => t[1]).filter(Boolean); return v.length ? "desde " + pesos(Math.min(...v)) : "a cotizar"; };

document.querySelectorAll("[data-marca]").forEach((n) => (n.textContent = MARCA.nombre));
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(a.dataset.wa || `Hola ${MARCA.nombre}! Quería consultar`)));

// ---------- redes sociales y Mercado Libre (zócalo)
const REDES = { instagram: MARCA.instagram && `https://instagram.com/${MARCA.instagram}`, tiktok: MARCA.tiktok && `https://www.tiktok.com/@${MARCA.tiktok}`,
  whatsapp: wa(`Hola ${MARCA.nombre}! Quería consultar`), mail: MARCA.mail && `mailto:${MARCA.mail}`, mercadolibre: MARCA.mercadolibre };
document.querySelectorAll("[data-red]").forEach((a) => { const u = REDES[a.dataset.red]; if (u) a.href = u; else a.hidden = true; });

// ---------- catálogo + filtros
const grilla = $("#grilla"), filtros = $("#filtros");
let filtro = "todo";
// interruptor Fotos reales / Pixel art (arriba de los filtros)
{
  const sw = el("div", "modo-switch"); sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Cómo ver el catálogo");
  [["real", "📷 Fotos reales"], ["pixel", "👾 Pixel art"]].forEach(([m, txt]) => {
    const b = el("button", "modo-btn" + (m === modoImg ? " on" : ""), txt); b.type = "button"; b.setAttribute("aria-pressed", String(m === modoImg));
    b.addEventListener("click", () => {
      if (modoImg === m) return; modoImg = m;
      sw.querySelectorAll(".modo-btn").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
      pintarCatalogo();
    });
    sw.appendChild(b);
  });
  document.getElementById("filtros").before(sw);
}
function pintarCatalogo() {
  grilla.replaceChildren();
  PRODUCTOS.filter((p) => filtro === "todo" || p.cat.includes(filtro)).forEach((p, i) => {
    const card = el("article", "card");
    card.style.setProperty("--i", i);
    const foto = el("div", "card-foto"); foto.appendChild(imagen(p, "foto-real"));
    foto.appendChild(el("span", "badge " + p.stock, p.stock === "listo" ? "Listo para entregar" : "A pedido"));
    const cuerpo = el("div", "card-cuerpo");
    cuerpo.appendChild(el("p", "card-cat", p.cat.map((c) => CATEGORIAS.find((k) => k.id === c).nombre).join(" · ")));
    cuerpo.appendChild(el("h3", "card-nombre", p.nombre));
    cuerpo.appendChild(el("p", "card-precio", desde(p)));
    const tams = el("div", "card-tams");
    p.tamanos.forEach(([t]) => tams.appendChild(el("span", "tam", t)));
    cuerpo.appendChild(tams);
    const b = el("button", "btn card-btn", "Ver ficha"); b.type = "button"; b.addEventListener("click", () => abrirFicha(p));
    cuerpo.appendChild(b);
    card.append(foto, cuerpo);
    grilla.appendChild(card);
  });
}
if (filtros) {
  [["todo", "Todo"], ...CATEGORIAS.map((c) => [c.id, c.nombre])].forEach(([id, nombre]) => {
    const b = el("button", "filtro" + (id === filtro ? " on" : ""), nombre); b.type = "button";
    b.addEventListener("click", () => { filtro = id; filtros.querySelectorAll(".filtro").forEach((x) => x.classList.toggle("on", x === b)); pintarCatalogo(); });
    filtros.appendChild(b);
  });
}
if (grilla) pintarCatalogo();

// ---------- ficha técnica (dialog)
const ficha = $("#ficha");
function abrirFicha(p) {
  const caja = $(".ficha-caja", ficha); caja.replaceChildren();
  const cerrar = el("button", "ficha-cerrar", "✕"); cerrar.type = "button"; cerrar.setAttribute("aria-label", "Cerrar"); cerrar.addEventListener("click", () => ficha.close());
  const foto = el("div", "ficha-foto" + (usaFoto(p) ? " con-foto" : "")); foto.appendChild(imagen(p, "foto-real"));
  if (usaFoto(p)) foto.appendChild(el("p", "ficha-nota", "Fotos de referencia" + (p.credito ? " · " + p.credito.replace(/^Fotos?: /, "") : "")));
  const info = el("div", "ficha-info");
  info.appendChild(el("span", "badge " + p.stock, p.stock === "listo" ? "Listo para entregar" : "Se imprime a pedido"));
  info.appendChild(el("h3", "ficha-nombre", p.nombre));
  info.appendChild(el("p", "ficha-desc", p.desc));
  const tabla = el("dl", "ficha-tabla");
  [["Material", p.material], ["Terminación", p.terminacion], ["Tiempo de impresión", p.tiempo],
   ["Entrega", p.stock === "listo" ? "En el día o envío" : "3 a 7 días hábiles"]].forEach(([k, v]) => { tabla.appendChild(el("dt", null, k)); tabla.appendChild(el("dd", null, v)); });
  info.appendChild(tabla);
  info.appendChild(el("p", "ficha-sub", "Tamaño"));
  const tams = el("div", "ficha-tams"), precio = el("p", "ficha-precio");
  let elegido = p.tamanos[0];
  const pedir = el("a", "btn btn-wa", "Pedir por WhatsApp"); pedir.target = "_blank"; pedir.rel = "noopener";
  const actualizar = () => {
    precio.textContent = elegido[1] ? pesos(elegido[1]) : "A cotizar";
    pedir.href = wa(`Hola ${MARCA.nombre}! Me interesa: ${p.nombre} (${elegido[0]}). ¿Está disponible?`);
  };
  p.tamanos.forEach((t, i) => {
    const b = el("button", "tam" + (i === 0 ? " on" : ""), t[0]); b.type = "button";
    b.addEventListener("click", () => { elegido = t; tams.querySelectorAll(".tam").forEach((x) => x.classList.toggle("on", x === b)); actualizar(); });
    tams.appendChild(b);
  });
  info.append(tams, precio);
  const acciones = el("div", "ficha-acciones");
  const consultar = el("a", "btn btn-sec", "Consultar por mail"); consultar.href = "#contacto"; consultar.addEventListener("click", () => { ficha.close(); $("#c-producto").value = p.nombre; });
  acciones.append(pedir, consultar);
  if (MARCA.mercadolibre) { const ml = el("a", "btn btn-ml", "Ver en Mercado Libre"); ml.href = MARCA.mercadolibre; ml.target = "_blank"; ml.rel = "noopener"; acciones.appendChild(ml); }
  info.appendChild(acciones);
  actualizar();
  caja.append(cerrar, foto, info);
  ficha.showModal();
}
ficha?.addEventListener("click", (e) => { if (e.target === ficha) ficha.close(); });

// ---------- cotizador a medida
const cot = $("#cotizador");
if (cot) {
  const alt = $("#q-altura", cot), mat = $("#q-material", cot), pin = $("#q-pintado", cot), out = $("#q-precio", cot), cm = $("#q-cm", cot), btn = $("#q-pedir", cot);
  const calc = () => {
    if (mat.value === "resina" && +alt.value > 25) alt.value = 25;
    const v = estimar(+alt.value, mat.value, pin.checked);
    cm.textContent = alt.value + " cm"; out.textContent = pesos(v);
    const av = $(".aventura");
    if (av) { av.style.setProperty("--esc", (0.5 + (alt.value - 5) / 35 * 1.1).toFixed(3)); }
    btn.href = wa(`Hola ${MARCA.nombre}! Quiero una pieza a pedido de ${alt.value} cm en ${mat.value === "resina" ? "resina" : "PLA"}${pin.checked ? ", pintada" : ""}. Estimado web: ${pesos(v)}. Te paso la imagen:`);
  };
  [alt, mat, pin].forEach((n) => n.addEventListener("input", () => { $(".aventura")?.classList.remove("auto"); calc(); })); calc();
}

// ---------- contacto: arma el mensaje y lo manda por WhatsApp o por mail (luego: formulario que llega directo al mail)
const form = $("#form-contacto");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (form.elements.web.value) return;            // honeypot anti-bots
  const d = Object.fromEntries(new FormData(form));
  const texto = `Hola ${MARCA.nombre}! Soy ${d.nombre.trim()}.\nMe interesa: ${d.producto.trim() || "una consulta"}\n${d.mensaje.trim()}`;
  if (e.submitter?.value === "mail") location.href = `mailto:${MARCA.mail}?subject=${encodeURIComponent("Consulta web - " + (d.producto || "impresión 3D"))}&body=${encodeURIComponent(texto)}`;
  else window.open(wa(texto), "_blank", "noopener");
});
}
