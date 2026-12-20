"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useOrder } from "@/features/order/OrderContext";
import type { JarSize, Product } from "@/types/product";

/** Size state for a product plus an action that pre-fills the order form and jumps to it. */
export function useProductOrder(product: Product) {
  const [size, setSize] = useState<JarSize>(product.defaultSize);
  const { select } = useOrder();
  const router = useRouter();

  const orderNow = () => {
    select({ productSlug: product.slug, size });
    router.push("/#order");
  };

  return { size, setSize, orderNow };
}
