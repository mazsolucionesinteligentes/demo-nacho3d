// v4 · pulida: el héroe recorre el mapa de niveles a medida que bajás; cada nivel se "prende" al llegar.
// Atado al scroll (nunca en loop). Con "reducir movimiento" se ve todo prendido y quieto.
{
const mapa = document.querySelector("[data-mapa]");
if (mapa) {
  const niveles = [...mapa.querySelectorAll(".nivel")];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pendiente = false, ultimo = -1, t = 0;
  const medir = () => {
    pendiente = false;
    const r = mapa.getBoundingClientRect(), vh = innerHeight;
    // empieza cuando el mapa asoma por abajo (85 % de la pantalla) y termina cuando su final llega al 55 %
    let m = quieto ? 1 : (vh * .85 - r.top) / (r.height + vh * .3);
    m = Math.min(1, Math.max(0, m));
    mapa.style.setProperty("--m", m.toFixed(4));
    niveles.forEach((n, i) => n.classList.toggle("on", m >= i / (niveles.length - 1) - .02));
    if (!quieto && Math.abs(m - ultimo) > .01 && m > 0 && m < 1) {       // pasito al moverse
      mapa.classList.add("camina"); clearTimeout(t); t = setTimeout(() => mapa.classList.remove("camina"), 320);
    }
    ultimo = m;
  };
  addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(medir); } }, { passive: true });
  addEventListener("resize", medir); medir();
}
}
