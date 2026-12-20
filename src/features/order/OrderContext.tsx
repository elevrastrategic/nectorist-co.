"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { JarSize } from "@/types/product";

export interface OrderSelection {
  productSlug: string;
  size: JarSize;
}

interface OrderContextValue {
  selection: OrderSelection | null;
  /** Remember what the visitor picked so the order form opens pre-filled. */
  select: (selection: OrderSelection) => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<OrderSelection | null>(null);
  const select = useCallback((s: OrderSelection) => setSelection(s), []);
  return <OrderContext.Provider value={{ selection, select }}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}
