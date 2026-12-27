import type { Categoria } from "./types";

export interface SeedProduct {
  slug: string;
  nombre: string;
  categoria: Categoria;
  precio: number;
  precio_anterior: number | null;
  descripcion: string;
  detalles: string[];
  stock: number;
  destacado: boolean;
  novedad: boolean;
  rating: number;
  reviews: number;
  imagen: string;
}

export const productos: SeedProduct[] = [
  {
    slug: "jarron-atlas",
    nombre: "Jarrón Atlas",
    categoria: "ceramica",
    precio: 5900,
    precio_anterior: 7200,
    descripcion:
      "Un jarrón de líneas orgánicas esmaltado a mano en tono terracota. Cada pieza sale del torno con pequeñas variaciones de tono que la hacen única, pensada para sostener un ramillete de flores secas o para lucir sola sobre una repisa.",
    detalles: [
      "Gres esmaltado a mano, acabado satinado",
      "18 cm de alto · 12 cm de diámetro · 1,4 kg",
      "Pieza única: puede presentar leves variaciones de tono",
      "Apto para flores frescas y secas",
    ],
    stock: 8,
    destacado: true,
    novedad: false,
    rating: 4.8,
    reviews: 124,
    imagen: "/products/jarron-atlas.svg",
  },
  {
    slug: "taza-luna",
    nombre: "Tazas Luna (set de 2)",
    categoria: "ceramica",
    precio: 2800,
    precio_anterior: null,
    descripcion:
      "Dos tazas de gres con interior esmaltado en color crema y un asa generosa que invita a quedarse un rato más. El Set Luna es ese regalo que siempre acierta, también cuando el regalo es para ti.",
    detalles: [
      "Set de 2 tazas de gres de 320 ml",
      "Interior esmaltado en crema, exterior natural",
      "Apto para lavavajillas y microondas",
      "Cada taza mide 9 cm de alto",
    ],
    stock: 15,
    destacado: false,
    novedad: true,
    rating: 4.9,
    reviews: 86,
    imagen: "/products/taza-luna.svg",
  },
  {
    slug: "plato-arena",
    nombre: "Platos Arena (set de 4)",
    categoria: "ceramica",
    precio: 4600,
    precio_anterior: null,
    descripcion:
      "Cuatro platos llanos de gres en tono arena, con el borde sin esmaltar para aportar textura. Se apilan con facilidad y combinan con cualquier mantel, del lino al algodón.",
    detalles: [
      "Set de 4 platos llanos de 26 cm",
      "Gres con esmalte mate en el centro",
      "Borde natural sin esmaltar",
      "Apto para lavavajillas y microondas",
    ],
    stock: 5,
    destacado: false,
    novedad: false,
    rating: 4.7,
    reviews: 63,
    imagen: "/products/plato-arena.svg",
  },
  {
    slug: "cojin-sierra",
    nombre: "Cojín Sierra",
    categoria: "textil",
    precio: 3400,
    precio_anterior: null,
    descripcion:
      "Un cojín de lana merina teñido en verde salvia con rayas anchas. Mullido por dentro, resistente por fuera: el equilibrio justo entre calidez y forma para un sofá o una butaca.",
    detalles: [
      "Fundas de lana merina 100 %",
      "45 × 45 cm, cierre invisible",
      "Relleno de fibra hipoalergénica incluido",
      "Limpieza en seco recomendada",
    ],
    stock: 12,
    destacado: true,
    novedad: false,
    rating: 4.6,
    reviews: 41,
    imagen: "/products/cojin-sierra.svg",
  },
  {
    slug: "manta-amanecer",
    nombre: "Manta Amanecer",
    categoria: "textil",
    precio: 8900,
    precio_anterior: 10500,
    descripcion:
      "Una manta de algodón orgánico tejida en punto enrollado, con degradado de terracota a crema. Ligera pero abrigada, perfecta para las tardes largas en el sofá.",
    detalles: [
      "Algodón orgánico certificado, 480 g",
      "130 × 180 cm, tejido en punto enrollado",
      "Degradado teñido a mano",
      "Lavable a máquina a 30 °C",
    ],
    stock: 7,
    destacado: true,
    novedad: true,
    rating: 4.9,
    reviews: 152,
    imagen: "/products/manta-amanecer.svg",
  },
  {
    slug: "cojin-mosaico",
    nombre: "Cojín Mosaico",
    categoria: "textil",
    precio: 3800,
    precio_anterior: null,
    descripcion:
      "Cojín de jacquard con un mosaico geométrico en azul índigo y crema. Una pieza con carácter que ordena la paleta de toda la estancia.",
    detalles: [
      "Tejido jacquard de algodón reciclado",
      "50 × 50 cm, cierre con botones",
      "Relleno de fibra hipoalergénica incluido",
      "Limpieza en seco recomendada",
    ],
    stock: 0,
    destacado: false,
    novedad: false,
    rating: 4.5,
    reviews: 29,
    imagen: "/products/cojin-mosaico.svg",
  },
  {
    slug: "lampara-nordica",
    nombre: "Lámpara Nórdica",
    categoria: "iluminacion",
    precio: 12900,
    precio_anterior: null,
    descripcion:
      "Una lámpara de mesa con pantalla de lino y base de cerámica mate. Su luz cálida y difusa convierte cualquier mesa auxiliar en el rincón favorito de la casa.",
    detalles: [
      "Pantalla de lino natural, base de cerámica mate",
      "32 cm de alto · portalámparas E14 (bombilla no incluida)",
      "Cable textil de 1,8 m con interruptor",
      "Luz cálida recomendada: 2700 K",
    ],
    stock: 4,
    destacado: true,
    novedad: false,
    rating: 4.8,
    reviews: 97,
    imagen: "/products/lampara-nordica.svg",
  },
  {
    slug: "lampara-terracota",
    nombre: "Lámpara Terracota",
    categoria: "iluminacion",
    precio: 9500,
    precio_anterior: 11800,
    descripcion:
      "Lámpara de sobremesa en cerámica torneada con acabado terracota. La pantalla blanca difumina la luz y el conjunto aporta ese punto cálido que faltaba en la sala.",
    detalles: [
      "Cerámica torneada esmaltada, pantalla de algodón",
      "38 cm de alto · portalámparas E27 (bombilla no incluida)",
      "Cable textil de 1,8 m con interruptor",
      "Luz cálida recomendada: 2700 K",
    ],
    stock: 9,
    destacado: false,
    novedad: true,
    rating: 4.7,
    reviews: 54,
    imagen: "/products/lampara-terracota.svg",
  },
  {
    slug: "vela-indigo",
    nombre: "Vela Índigo",
    categoria: "decoracion",
    precio: 2400,
    precio_anterior: null,
    descripcion:
      "Vela de cera de soja con aroma a cedro y ámbar, vertida en un vaso de cerámica reutilizable. Cuarenta horas de llama tranquila y una estantería que huele a hogar.",
    detalles: [
      "Cera de soja 100 % natural, mecha de algodón",
      "Aroma a cedro y ámbar, 40 h de combustión",
      "Vaso de cerámica reutilizable de 9 cm",
      "Sin parafina ni derivados del petróleo",
    ],
    stock: 22,
    destacado: false,
    novedad: false,
    rating: 4.6,
    reviews: 38,
    imagen: "/products/vela-indigo.svg",
  },
  {
    slug: "cesta-raquel",
    nombre: "Cesta Raquel",
    categoria: "decoracion",
    precio: 4200,
    precio_anterior: null,
    descripcion:
      "Cesta tejida a mano con palma natural y asas reforzadas. Sirve para la leña, las mantas o la ropa; también para dejarla vacía junto a la puerta, que ya hace composición.",
    detalles: [
      "Palma natural tejida a mano",
      "38 × 30 × 28 cm, asas reforzadas",
      "Cesta con voz propia: cada pieza es única",
      "Limpiar con un paño seco",
    ],
    stock: 6,
    destacado: false,
    novedad: false,
    rating: 4.5,
    reviews: 33,
    imagen: "/products/cesta-raquel.svg",
  },
  {
    slug: "bandeja-madera",
    nombre: "Bandeja Madera",
    categoria: "decoracion",
    precio: 5500,
    precio_anterior: null,
    descripcion:
      "Bandeja de madera de nogal aceitada, con asas laterales y bordes redondeados. Para el desayuno en la cama, las llaves o la colección de velas que nunca sabes dónde poner.",
    detalles: [
      "Madera de nogal con acabado aceitado",
      "42 × 28 cm, asas laterales",
      "Bordes redondeados y fondo antiderrames",
      "Limpiar con un paño húmedo",
    ],
    stock: 10,
    destacado: false,
    novedad: true,
    rating: 4.8,
    reviews: 71,
    imagen: "/products/bandeja-madera.svg",
  },
  {
    slug: "jarron-duna",
    nombre: "Jarrón Duna",
    categoria: "ceramica",
    precio: 6800,
    precio_anterior: null,
    descripcion:
      "Un jarrón esbelto de cuello estrecho y esmalte crema, torneado a mano. Su silueta sencilla realza cualquier ramo y funciona igual de bien como escultura independiente.",
    detalles: [
      "Gres torneado a mano, esmalte crema brillante",
      "24 cm de alto · 10 cm de diámetro · 1,1 kg",
      "Pieza única con leves variaciones de forma",
      "No apto para lavavajillas",
    ],
    stock: 3,
    destacado: true,
    novedad: false,
    rating: 4.9,
    reviews: 88,
    imagen: "/products/jarron-duna.svg",
  },
];
