{
// Banner pixel art propio: cielo, estrellas, montañas, nieve y una impresora 3D imprimiendo. Todo SVG con rects.
const SVG = "http://www.w3.org/2000/svg", W = 192, H = 72;
const svg = document.createElementNS(SVG, "svg");
svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
svg.setAttribute("shape-rendering", "crispEdges"); svg.setAttribute("aria-hidden", "true"); svg.classList.add("banner-svg");
const r = (x, y, w, h, c, cls) => { const e = document.createElementNS(SVG, "rect"); e.setAttribute("x", x); e.setAttribute("y", y); e.setAttribute("width", w); e.setAttribute("height", h); e.setAttribute("fill", c); if (cls) e.setAttribute("class", cls); svg.appendChild(e); };
["#1b1440", "#22195a", "#2d1f73", "#3b2690", "#5a2fa6", "#8a3cb0", "#c04a9e"].forEach((c, i) => r(0, i * 7, W, 8, c));
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
for (let i = 0; i < 46; i++) r(Math.floor(rnd() * W), Math.floor(rnd() * 34), 1, 1, i % 5 ? "#ffffff" : "#ffc93c", "estrella");
r(50, 6, 8, 8, "#fff3c4"); r(49, 7, 1, 6, "#fff3c4"); r(58, 7, 1, 6, "#fff3c4"); r(51, 5, 6, 1, "#fff3c4"); r(51, 14, 6, 1, "#fff3c4"); r(53, 8, 2, 2, "#f2d98d");
const sierra = (base, alto, paso, color, fase) => { for (let x = 0; x < W; x++) { const h = Math.round(alto * (0.55 + 0.45 * Math.sin((x + fase) / paso)) * (0.8 + 0.2 * Math.sin((x + fase) / (paso / 3)))); r(x, base - h, 1, h + 40, color); } };
sierra(56, 22, 14, "#3a2a7a", 0); sierra(60, 12, 9, "#271d5c", 30);
for (let x = 0; x < W; x += 1) { const h = Math.round(3 + 2 * Math.sin(x / 6)); r(x, 62 - h, 1, h + 12, "#ecf3ff"); }
r(0, 64, W, 8, "#cddcf5");
// impresora 3D (marco, cama, eje, boquilla, pieza a medio imprimir)
const ix = 40, iy = 30;
r(ix, iy, 30, 2, "#ff5ea8"); r(ix, iy, 2, 32, "#ff5ea8"); r(ix + 28, iy, 2, 32, "#ff5ea8"); r(ix - 2, iy + 31, 34, 3, "#3df5ff");
r(ix + 4, iy + 28, 22, 2, "#14112b"); r(ix + 2, iy + 10, 26, 1, "#8d99ae");
r(ix + 13, iy + 8, 4, 4, "#ffc93c", "boquilla"); r(ix + 14, iy + 12, 2, 2, "#ff8f3d", "boquilla");
[["#3df5ff", 26], ["#3df5ff", 24], ["#7bf7ff", 22], ["#3df5ff", 20], ["#7bf7ff", 18]].forEach(([c, y], i) => r(ix + 10 - (i > 2 ? 0 : 1), iy + y, i > 2 ? 10 : 12, 2, c, "capa"));
// arbolitos nevados
[[96, 50], [112, 53], [176, 49]].forEach(([x, y]) => { r(x + 3, y - 8, 2, 2, "#2a9d55"); r(x + 2, y - 6, 4, 2, "#2a9d55"); r(x + 1, y - 4, 6, 2, "#2a9d55"); r(x, y - 2, 8, 2, "#2a9d55"); r(x + 3, y, 2, 3, "#8a5a3b"); r(x + 2, y - 6, 1, 1, "#fff"); r(x + 5, y - 4, 1, 1, "#ffc93c"); });
document.querySelector(".banner").prepend(svg);
}
