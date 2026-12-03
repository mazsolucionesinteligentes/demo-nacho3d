// Pixel art PROPIO de la demo (no personajes con licencia). Se reemplaza por fotos reales de las piezas.
const SVG = "http://www.w3.org/2000/svg";

const SPRITES = {
  mini: { pal: { R: "#e63946", A: "#c0c8dc", D: "#5b6280", W: "#e8eef8", K: "#ffc93c", b: "#4a4e6e", B: "#2b2d42" }, px: [
    "......RR........", ".....AAAA......W", ".....ADDA.....W.", ".....AAAA....W..", "....AAAAAA.KW...", "...AAAAAAAAK....",
    "...A.AAAA.A.....", "...A.AAAA.......", ".....DDDD.......", ".....A..A.......", ".....A..A.......", "....DD..DD......",
    "..bbbbbbbbbb....", ".BBBBBBBBBBBB...", "..BBBBBBBBBB....", "................"] },
  impresora: { pal: { F: "#ff5ea8", G: "#8d99ae", Y: "#ffc93c", C: "#3df5ff", B: "#2b2d42" }, px: [
    "................", ".FFFFFFFFFFFFFF.", ".F............F.", ".FGGGGGYGGGGGGF.", ".F.....Y......F.", ".F............F.",
    ".F....CCCC....F.", ".F...CC..CC...F.", ".F......CC....F.", ".F.....CC.....F.", ".F.....CC.....F.", ".F............F.",
    ".F.....CC.....F.", ".FBBBBBBBBBBBBF.", "FFFFFFFFFFFFFFFF", "................"] },
  figura: { pal: { H: "#ff5ea8", S: "#ffd9b8", E: "#1d1b3a", M: "#c2416f", C: "#3d6bff", P: "#1d1b3a", B: "#ffffff" }, px: [
    "................", "....HHHHHHH.....", "...HHHHHHHHH....", "..HHHHHHHHHHH...", "..HHSSSSSSSHH...", "..HSSESSSESSH...",
    "..HSSESSSESSH...", "...SSSSMSSSS....", "....SSSSSSS.....", "....CCCCCCC.....", "...CCCCCCCCC....", "..SCCCCCCCCCS...",
    "..SCCCCCCCCCS...", "....PPP.PPP.....", "....PPP.PPP.....", "...BBBB.BBBB...."] },
  dragon: { pal: { G: "#2fbf71", W: "#9be7c4", E: "#1d1b3a", R: "#ff6b3d", L: "#c8f7a0" }, px: [
    "................", "..........GG....", ".........GGGG...", "....W...GGEGGG..", "...WWW..GGGGGGR.", "..WWWWW.GGGG....",
    ".WWWWWWGGGGG....", "....GGGGGGGG....", "...GGGGGGGGGG...", "..GGGLLLLGGGGG..", "..GGLLLLLLGG.GG.", "...GGLLLLGG...G.",
    "....GGGGGG....G.", "....GG..GG...GG.", "...GGG..GGG.....", "................"] },
  joystick: { pal: { C: "#2b2d42", D: "#8d99ae", A: "#ff5ea8", R: "#3d6bff", S: "#ffb703" }, px: [
    "................", "................", "................", "..CCCCCCCCCCCC..", ".CCCCCCCCCCCCCC.", ".CCDCCCCCCCCACC.",
    ".CDDDCCCCCCRCAC.", ".CCDCCCCCCCCACC.", ".CCCCCCCCCCCCCC.", "..CCC......CCC..", "................", "...SSSSSSSSSS...",
    "....SSSSSSSS....", "....SS....SS....", "..SSSSSSSSSSSS..", "..SSSSSSSSSSSS.."] },
  corazon: { pal: { R: "#8d99ae", H: "#ff3d6e", W: "#ffd1dc" }, px: [
    "................", ".......RR.......", "......R..R......", ".......RR.......", "...HHH...HHH....", "..HHHHH.HHHHH...",
    "..HWHHHHHHHHH...", "..HHHHHHHHHHH...", "...HHHHHHHHH....", "....HHHHHHH.....", ".....HHHHH......", "......HHH.......",
    ".......H........", "................", "................", "................"] },
  bola: { pal: { K: "#8d99ae", Y: "#ffc93c", R: "#e63946", W: "#ffd6d6" }, px: [
    ".......K........", "......KKK.......", "......YYY.......", "....RRRRRRR.....", "...RRRWRRRRR....", "..RRWWRRRRRRR...",
    "..RRRRRRRRRRR...", "..YYYYYYYYYYY...", "..RRRRRRRRRRR...", "..RRRRRRRRRRR...", "...RRRRRRRRR....", "....RRRRRRR.....",
    "......RRR.......", "................", "................", "................"] },
  arbol: { pal: { Y: "#ffc93c", G: "#2a9d55", R: "#e63946", T: "#8a5a3b", B: "#d9d9e3" }, px: [
    ".......Y........", "......YYY.......", ".......G........", "......GGG.......", ".....GGRGG......", "....GGGGGGG.....",
    ".....GGGGG......", "....GGGGYGG.....", "...GGGGGGGGG....", "....GGRGGGG.....", "...GGGGGGGGG....", "..GGGGGGGYGGG...",
    ".GGGGGGGGGGGGG..", "......TTT.......", "......TTT.......", "....BBBBBBB....."] },
  maceta: { pal: { L: "#2fbf71", O: "#ff9f6b", o: "#ffc4a3" }, px: [
    "................", "......L.L.......", ".....LLLLL......", "....LL.L.LL.....", "...L..LLL..L....", ".......L........",
    ".......L........", "...OOOOOOOOOO...", "...OoOOoOOoOO...", "....OOOoOOOO....", "....OoOOOOoO....", ".....OOOoOO.....",
    ".....OOOOOO.....", "................", "................", "................"] },
  busto: { pal: { S: "#b8c0ff", B: "#7b61ff", P: "#ffc93c" }, px: [
    "................", "......SSSS......", ".....SSSSSS.....", "....SSSSSSSS....", "....SSSSSSSS..P.", "....SSSSSSSS.PPP",
    ".....SSSSSS...P.", "......SSSS......", "...SSSSSSSSSS...", "..SSSSSSSSSSSS..", "..SSSSSSSSSSSS..", "..BBBBBBBBBBBB..",
    "..BBBBBBBBBBBB..", "................", "................", "................"] },
};

function sprite(nombre, clase = "sprite") {
  const s = SPRITES[nombre];
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("class", clase);
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("aria-hidden", "true");
  s.px.forEach((fila, y) => [...fila].forEach((c, x) => {
    if (c === ".") return;
    const r = document.createElementNS(SVG, "rect");
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", 1); r.setAttribute("height", 1);
    r.setAttribute("fill", s.pal[c] || "#000");
    svg.appendChild(r);
  }));
  return svg;
}
