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
    ["#4a6cf7", "#5b7cf8", "#7390f9", "#93a6f7", "#b9b8f0", "#e5c0e0", "#ffd0c8"].forEach((c, i) => r(0, i * 5, W, 6, c));
    r(0, 35, W, 21, "#ffd9c4");
    r(30, 6, 5, 5, "#fff3c4"); r(29, 7, 1, 3, "#fff3c4"); r(35, 7, 1, 3, "#fff3c4");
    [[14, 8], [70, 4], [128, 10], [168, 5]].forEach(([x, y], i) => { const g = "nube" + (i % 2); r(x + 2, y, 10, 2, "#fff", g); r(x, y + 2, 16, 3, "#fff", g); r(x + 4, y + 5, 9, 1, "#e3efff", g); });
    const sierra = (base, alto, paso, color, fase) => { for (let x = 0; x < W; x++) { const h = Math.round(alto * (0.5 + 0.5 * Math.sin((x + fase) / paso))); r(x, base - h, 1, h + 30, color); } };
    sierra(44, 14, 13, "#9b8fd6", 10); sierra(48, 12, 9, "#7fc96a", 4); sierra(53, 7, 6, "#4fae45", 40);
    // castillo lejano genérico (bajo, para no chocar con el marcador)
    r(156, 38, 14, 12, "#a9b4d6"); r(153, 34, 5, 16, "#97a3c9"); r(168, 34, 5, 16, "#97a3c9");
    [153, 156, 168, 171].forEach((x) => r(x, 32, 2, 2, "#97a3c9")); r(161, 43, 4, 7, "#5b6280"); r(155, 29, 1, 5, "#5b6280"); r(156, 29, 3, 2, "#e63946");
    sec.prepend(svg);

    const heroe = sec.querySelector(".av-heroe"); heroe.appendChild(sprite("heroe2", "av-sprite"));
    sec.querySelector(".av-cofre").appendChild(sprite("cofre", "av-cofre-s"));
    sec.querySelectorAll(".av-pino").forEach((p) => p.appendChild(sprite("arbolito", "av-pino-s")));
    const vidas = sec.querySelector(".av-vidas"); for (let i = 0; i < 3; i++) vidas.appendChild(sprite("vida", "av-mini"));
        const items = sec.querySelector(".av-items");
    [["moneda", 4, 18], ["gema", 12, 40], ["estrella", 22, 12], ["vida", 46, 14], ["pocion", 30, 30], ["moneda", 94, 14], ["gema", 96, 60], ["estrella", 52, 34]]
      .forEach(([n, x, y], i) => { const s = document.createElement("span"); s.className = "av-item"; s.style.setProperty("--x", x + "%"); s.style.setProperty("--y", y + "%"); s.style.setProperty("--d", (i * 0.35) + "s"); s.appendChild(sprite(n, "av-mini")); items.appendChild(s); });
  }
}
