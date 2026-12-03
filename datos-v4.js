// Copia de comun/datos.js para la versión pulida (única diferencia: mini-2b, la aventurera centrada).
// Datos de la DEMO. Todo esto se reemplaza por lo del cliente: marca, contacto, productos, fotos y precios reales.
const MARCA = {
  nombre: "Nacho 3D",                 // nombre provisorio
  whatsapp: "5491100000000",          // provisorio: va el WhatsApp del cliente
  mail: "hola@nacho3d.com.ar",        // provisorio
  instagram: "nacho3d",               // provisorio
  tiktok: "nacho3d",                  // provisorio
  mercadolibre: "https://www.mercadolibre.com.ar/", // PROVISORIO: va el link de su tienda de Mercado Libre
};

const CATEGORIAS = [
  { id: "anime", nombre: "Anime" },
  { id: "gamer", nombre: "Gamer" },
  { id: "rol", nombre: "Rol" },
  { id: "medida", nombre: "A medida" },
];

// stock: "listo" = ya impreso, sale en el día · "pedido" = se imprime cuando lo pedís
// foto: ruta a la foto real (ej. "../fotos/figuras.webp"); si está vacía se muestra el dibujo pixel.
const PRODUCTOS = [
  { id: "figuras-anime", nombre: "Figuras anime", cat: ["anime"], foto: "comun/fotos/figuras-anime.webp?v=1796279329", arte: "comun/img/card-figuras-anime.png?v=1796279329", sprite: "figura", stock: "pedido",
    desc: "Tu personaje favorito impreso en resina, con mucho detalle. Mandanos la imagen y lo hacemos.",
    material: "Resina 8K o PLA", terminacion: "Gris para pintar o pintada a mano", tiempo: "2 a 4 días",
    tamanos: [["10 cm", 16000], ["15 cm", 24000], ["20 cm", 36000], ["30 cm", 62000]] },
  { id: "criaturas", nombre: "Criaturas", cat: ["anime", "gamer"], foto: "comun/fotos/criaturas.webp?v=1796279329", arte: "comun/img/card-criaturas.png?v=1796279329", sprite: "ent", stock: "listo",
    desc: "Ents, monstruos y bestias fantásticas para tu colección o tu mesa de juego. En gris o pintadas a mano.",
    material: "PLA Silk (brillo metalizado)", terminacion: "Color del filamento o pintada", tiempo: "8 a 14 horas",
    tamanos: [["15 cm", 9500], ["25 cm", 15000], ["40 cm", 26000]] },
  { id: "miniaturas-rol", nombre: "Miniaturas de rol", cat: ["rol"], foto: "", fotos: ["comun/fotos/mini-1.webp?v=1796279329", "comun/fotos/mini-2b.webp?v=1796279329", "comun/fotos/mini-3.webp?v=1796279329", "comun/fotos/mini-4.webp?v=1796279329", "comun/fotos/mini-5.webp?v=1796279329"], credito: "Fotos: Tobias Bomm (CC BY 2.0), Laenulfean (CC BY-SA 2.0), Benimoto (CC BY 2.0)", arte: "comun/img/card-miniaturas-rol.png?v=1796279329", sprite: "mini", stock: "pedido",
    desc: "Guerreros, bárbaros, monstruos y escenografía para wargames, Dungeons & Dragons y juegos de mesa. En escala 28 o 32 mm.",
    material: "Resina 8K", terminacion: "Gris para pintar o pintada a mano", tiempo: "1 a 3 días",
    tamanos: [["1 mini 28 mm", 4500], ["Pack x5", 19000], ["Monstruo grande", 14000]] },
  { id: "llaveros", nombre: "Llaveros", cat: ["gamer", "anime"], foto: "comun/fotos/llaveros.webp?v=1796279329", arte: "comun/img/card-llaveros.png?v=1796279329", sprite: "corazon", stock: "listo",
    desc: "De personajes, logos o con tu nombre. Ideales para regalar o como souvenir.",
    material: "PLA multicolor", terminacion: "1 o 2 colores", tiempo: "40 minutos c/u",
    tamanos: [["1 unidad", 3500], ["Pack x5", 14000], ["Pack x20", 45000]] },
  { id: "soporte-joystick", nombre: "Soporte para joystick", cat: ["gamer"], foto: "comun/fotos/soporte-joystick.webp?v=1796279329", arte: "comun/img/card-soporte-joystick.png?v=1796279329", sprite: "joystick", stock: "listo",
    desc: "Para tener el joystick a mano y ordenado. Entra el de PlayStation, Xbox y la mayoría de los genéricos.",
    material: "PETG (resistente)", terminacion: "Negro, blanco o del color que elijas", tiempo: "5 horas",
    tamanos: [["Simple", 9500], ["Doble", 15000], ["Con auriculares", 19000]] },
  { id: "a-medida", nombre: "Tu pieza a medida", cat: ["medida"], foto: "comun/fotos/a-medida.webp?v=1796279329", credito: "Foto: Creative Tools · CC BY 2.0", arte: "comun/img/card-a-medida.png?v=1796279329", sprite: "impresora", stock: "pedido",
    desc: "¿Tenés una idea, una foto o un archivo? Lo imprimimos. Usá el cotizador de abajo para ver cuánto sale según el tamaño.",
    material: "PLA, PETG o resina", terminacion: "Como la quieras", tiempo: "Según la pieza",
    tamanos: [["5 cm", 7000], ["15 cm", 22000], ["30 cm", 55000]] },
];

// Cotizador "a medida": precio estimado por altura (PLA, sin pintar). Pintado +40 %, resina +25 %.
const TABLA_ALTURA = [[5, 7000], [10, 14000], [15, 22000], [20, 32000], [30, 55000], [40, 85000]];

function estimar(altura, material, pintado) {
  let p = TABLA_ALTURA[TABLA_ALTURA.length - 1][1];
  for (let i = 1; i < TABLA_ALTURA.length; i++) {
    const [h0, p0] = TABLA_ALTURA[i - 1], [h1, p1] = TABLA_ALTURA[i];
    if (altura <= h1) { p = p0 + (p1 - p0) * (altura - h0) / (h1 - h0); break; }
  }
  if (material === "resina") p *= 1.25;
  if (pintado) p *= 1.4;
  return Math.round(p / 500) * 500;
}

const pesos = (n) => "$" + n.toLocaleString("es-AR");
