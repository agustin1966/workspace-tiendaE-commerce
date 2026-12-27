export type Categoria = "ceramica" | "textil" | "iluminacion" | "decoracion";

export interface Product {
  id: number;
  slug: string;
  nombre: string;
  categoria: Categoria;
  precio: number; // céntimos de euro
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

export interface OrderItem {
  slug: string;
  nombre: string;
  imagen: string;
  precio: number;
  cantidad: number;
}

export interface Order {
  id: number;
  numero: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigo_postal: string;
  pais: string;
  envio: string;
  pago: string;
  subtotal: number;
  coste_envio: number;
  total: number;
  estado: string;
  creado: number;
  items: OrderItem[];
}

export interface CartLine {
  slug: string;
  nombre: string;
  imagen: string;
  precio: number;
  cantidad: number;
  stock: number;
}

export const CATEGORIAS: { slug: Categoria; nombre: string; descripcion: string }[] = [
  { slug: "ceramica", nombre: "Cerámica", descripcion: "Piezas esmaltadas a mano, una a una." },
  { slug: "textil", nombre: "Textil", descripcion: "Lanas naturales y algodón orgánico." },
  { slug: "iluminacion", nombre: "Iluminación", descripcion: "Luz cálida para cada rincón." },
  { slug: "decoracion", nombre: "Decoración", descripcion: "Objetos que cuentan historias." },
];
