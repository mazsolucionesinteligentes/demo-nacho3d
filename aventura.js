// Banner "aventura": héroe pixel propio que crece con la barrita del cotizador + ítems gamer flotando.
{
  document.querySelector(".deco-izq")?.appendChild(sprite("impresora", "deco-sprite"));
  document.querySelector(".deco-der")?.appendChild(sprite("dragon", "deco-sprite"));
  const sec = document.querySelector(".aventura");
  if (sec) {
    const NS = "http://www.w3.org/2000/svg", W = 192, H = 56;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
    svg.setAttribute("shape-rendering", "crispEdges"); svg.setAttribute("aria-hidden", "true"); svg.classList.add("av-fondo");
    const r = (x, y, w, h, c, cls) => { const e = document.createElementNS(NS, "rect"); e.setAttribute("x", x); e.setAttribute("y", y); e.setAttribute("width", w); e.setAttribute("height", h); e.setAttribute("fill", c); if (cls) e.setAttribute("class", cls); svg.appendChild(e); };
    const o = (x, y, w, h, c, op) => { r(x, y, w, h, c); svg.lastChild.setAttribute("fill-opacity", op); };
    // bosque mágico: cielo verde azulado, rayos de luz, árboles en 3 planos
    ["#0e2f3a", "#123a44", "#17474f", "#1d555a", "#246466", "#2c7471", "#36857b", "#3f9282"].forEach((c, i) => r(0, i * 7, W, 8, c));
    for (let k = 0; k < 5; k++) { const bx = 30 + k * 34; for (let y = 0; y < 50; y += 2) o(bx + y * 0.45, y, 6, 2, "#fff6c8", 0.07); }
    let sd = 11; const rn = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
    const arbol = (x, w, top, tronco, copa, h) => { r(x, top, w, 60, tronco); for (let k = 0; k < 4; k++) r(x - 6 + Math.floor(rn() * 4), top - 6 - k * 4, w + 12 - k * 2, 6, copa); };
    for (let k = 0; k < 14; k++) arbol(Math.floor(rn() * W), 2 + Math.floor(rn() * 2), 8 + Math.floor(rn() * 10), "#143f42", "#1a4f4c");
    for (let k = 0; k < 7; k++) arbol(Math.floor(rn() * W), 4 + Math.floor(rn() * 3), 6 + Math.floor(rn() * 8), "#0c2a2e", "#123b38");
    r(0, 48, W, 8, "#2b6e4a"); for (let x = 0; x < W; x += 3) r(x, 46 + Math.floor(rn() * 2), 2, 3, "#358a55");
    sec.prepend(svg);

    const heroe = sec.querySelector(".av-heroe"); { const h = document.createElement("img"); h.src = "comun/img/heroe-elfa.png?v=1796275696"; h.alt = ""; h.className = "av-sprite arte"; heroe.appendChild(h); }
    sec.querySelector(".av-cofre").appendChild(sprite("cofre", "av-cofre-s"));
    sec.querySelectorAll(".av-pino").forEach((p) => { p.appendChild(sprite("hongo", "av-pino-s")); p.appendChild(sprite("hongo", "av-pino-s chico")); });
    for (let k = 0; k < 22; k++) { const l = document.createElement("span"); l.className = "luciernaga"; l.style.setProperty("--x", Math.random() * 100 + "%"); l.style.setProperty("--y", 8 + Math.random() * 70 + "%"); l.style.setProperty("--d", -Math.random() * 4 + "s"); sec.querySelector(".av-items").appendChild(l); }
    const vidas = sec.querySelector(".av-vidas"); for (let i = 0; i < 3; i++) vidas.appendChild(sprite("vida", "av-mini"));
        const items = sec.querySelector(".av-items");
    [["gema", 6, 22], ["moneda", 20, 12], ["pocion", 34, 30], ["vida", 50, 14], ["gema", 95, 50], ["moneda", 92, 12]]
      .forEach(([n, x, y], i) => { const s = document.createElement("span"); s.className = "av-item"; s.style.setProperty("--x", x + "%"); s.style.setProperty("--y", y + "%"); s.style.setProperty("--d", (i * 0.35) + "s"); s.appendChild(sprite(n, "av-mini")); items.appendChild(s); });
  }
}
