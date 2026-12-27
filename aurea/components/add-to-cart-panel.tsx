"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { useCart } from "./cart-provider";
import { useToast } from "./toast";
import { QuantityStepper } from "./quantity-stepper";
import { IconBag, IconCheck } from "./icons";

export function AddToCartPanel({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { notify } = useToast();
  const router = useRouter();

  const agotado = product.stock <= 0;
  const max = Math.max(product.stock, 1);

  function handleAdd() {
    addItem(product, qty);
    notify(`${product.nombre} añadido al carrito`, {
      href: "/carrito",
      label: "Ver carrito",
    });
    setQty(1);
  }

  function handleBuyNow() {
    addItem(product, qty);
    router.push("/checkout");
  }

  if (agotado) {
    return (
      <div className="space-y-3">
        <button type="button" disabled className="btn-outline w-full cursor-not-allowed opacity-60">
          <IconBag className="h-4 w-4" />
          Agotado temporalmente
        </button>
        <p className="text-xs text-muted">
          Déjanos tu email en la newsletter y te avisaremos cuando vuelva.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <QuantityStepper value={qty} onChange={setQty} max={max} />
        <span className="text-sm text-muted">
          {product.stock <= 5
            ? `Solo quedan ${product.stock} ${product.stock === 1 ? "unidad" : "unidades"}`
            : "En stock"}
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleAdd} className="btn-terracotta sm:flex-1">
          <IconBag className="h-4 w-4" />
          Añadir al carrito
        </button>
        <button type="button" onClick={handleBuyNow} className="btn-outline sm:flex-1">
          Comprar ahora
        </button>
      </div>

      <ul className="space-y-2 border-t border-line pt-4 text-sm text-muted">
        <li className="flex items-center gap-2">
          <IconCheck className="h-4 w-4 shrink-0 text-olive" />
          Envío gratis en pedidos superiores a 80 €
        </li>
        <li className="flex items-center gap-2">
          <IconCheck className="h-4 w-4 shrink-0 text-olive" />
          Devoluciones gratuitas durante 30 días
        </li>
        <li className="flex items-center gap-2">
          <IconCheck className="h-4 w-4 shrink-0 text-olive" />
          Piezas hechas a mano, una a una
        </li>
      </ul>
    </div>
  );
}
