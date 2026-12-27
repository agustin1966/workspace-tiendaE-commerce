import { CartContents } from "@/components/cart-contents";
import { listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function CarritoPage() {
  const candidatos = listProducts().slice(0, 12);

  return <CartContents recomendados={candidatos} />;
}
