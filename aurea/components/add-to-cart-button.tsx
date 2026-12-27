"use client";

import { useCart, type AddableProduct } from "./cart-provider";
import { useToast } from "./toast";
import { IconBag, IconPlus } from "./icons";
import type { Product } from "@/lib/types";

export function AddToCartButton({
  product,
  variant = "icon",
}: {
  product: Product;
  variant?: "icon" | "full";
}) {
  const { addItem } = useCart();
  const { notify } = useToast();

  if (product.stock <= 0) {
    return variant === "full" ? (
      <button type="button" disabled className="btn-outline w-full cursor-not-allowed opacity-50">
        Agotado
      </button>
    ) : (
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-xs text-muted">
        —
      </span>
    );
  }

  function handleAdd() {
    addItem(product, 1);
    notify(`${product.nombre} añadido al carrito`, {
      href: "/carrito",
      label: "Ver carrito",
    });
  }

  if (variant === "full") {
    return (
      <button type="button" onClick={handleAdd} className="btn-terracotta w-full">
        <IconBag className="h-4 w-4" />
        Añadir al carrito
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      aria-label={`Añadir ${product.nombre} al carrito`}
      title="Añadir al carrito"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
    >
      <IconPlus className="h-4 w-4" />
    </button>
  );
}
