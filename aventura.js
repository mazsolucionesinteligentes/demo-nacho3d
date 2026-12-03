// Banner "aventura": héroe pixel propio que crece con la barrita del cotizador + ítems gamer flotando.
{
  const sec = document.querySelector(".aventura");
  if (sec) {
    const NS = "http://www.w3.org/2000/svg", W = 192, H = 56;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
    svg.setAttribute("shape-rendering", "crispEdges"); svg.setAttribute("aria-hidden", "true"); svg.classList.add("av-fondo");
    const r = (x, y, w, h, c, cls) => { const e = document.createElementNS(NS, "rect"); e.setAttribute("x", x); e.setAttribute("y", y); e.setAttribute("width", w); e.setAttribute("height", h); e.setAttribute("fill", c); if (cls) e.setAttribute("class", cls); svg.appendChild(e); };
    ["#3a86ff", "#4f97ff", "#66a8ff", "#80b9ff", "#9bcaff", "#b8dbff"].forEach((c, i) => r(0, i * 6, W, 7, c));
    r(0, 36, W, 20, "#b8dbff");
    [[14, 8], [70, 4], [128, 10], [168, 5]].forEach(([x, y], i) => { const g = "nube" + (i % 2); r(x + 2, y, 10, 2, "#fff", g); r(x, y + 2, 16, 3, "#fff", g); r(x + 4, y + 5, 9, 1, "#e3efff", g); });
    const sierra = (base, alto, paso, color, fase) => { for (let x = 0; x < W; x++) { const h = Math.round(alto * (0.5 + 0.5 * Math.sin((x + fase) / paso))); r(x, base - h, 1, h + 30, color); } };
    sierra(46, 16, 11, "#8fd16a", 4); sierra(52, 9, 7, "#5cb84a", 40);
    // castillo lejano genérico
    r(150, 26, 18, 22, "#a9b4d6"); r(146, 20, 6, 28, "#97a3c9"); r(166, 20, 6, 28, "#97a3c9");
    [146, 149, 166, 169].forEach((x) => r(x, 18, 2, 2, "#97a3c9")); r(156, 38, 6, 10, "#5b6280"); r(148, 15, 1, 5, "#5b6280"); r(149, 15, 4, 2, "#e63946");
    sec.prepend(svg);

    const heroe = sec.querySelector(".av-heroe"); heroe.appendChild(sprite("heroe", "av-sprite"));
    const vidas = sec.querySelector(".av-vidas"); for (let i = 0; i < 3; i++) vidas.appendChild(sprite("vida", "av-mini"));
    sec.querySelector(".av-moneda").appendChild(sprite("moneda", "av-mini"));
    const items = sec.querySelector(".av-items");
    [["moneda", 6, 34], ["gema", 15, 60], ["estrella", 24, 22], ["vida", 33, 52], ["pocion", 66, 50], ["moneda", 74, 26], ["gema", 84, 58], ["estrella", 92, 30]]
      .forEach(([n, x, y], i) => { const s = document.createElement("span"); s.className = "av-item"; s.style.setProperty("--x", x + "%"); s.style.setProperty("--y", y + "%"); s.style.setProperty("--d", (i * 0.35) + "s"); s.appendChild(sprite(n, "av-mini")); items.appendChild(s); });
  }
}
