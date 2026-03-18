"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import {
  Product, User, Sale, StockMovement,
  INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_SALES,
} from "@/lib/data";

type Toast = { id: number; message: string };

type AppCtx = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  sales: Sale[];
  setSales: React.Dispatch<React.SetStateAction<Sale[]>>;
  movements: StockMovement[];
  setMovements: React.Dispatch<React.SetStateAction<StockMovement[]>>;
  toasts: Toast[];
  toast: (msg: string) => void;
};

const Ctx = createContext<AppCtx>(null!);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }: { children: ReactNode }) {
  const [products, setProducts]   = useState<Product[]>(INITIAL_PRODUCTS);
  const [users, setUsers]         = useState<User[]>(INITIAL_USERS);
  const [sales, setSales]         = useState<Sale[]>(INITIAL_SALES);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [toasts, setToasts]       = useState<Toast[]>([]);

  const toast = useCallback((message: string) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);

  return (
    <Ctx.Provider value={{ products, setProducts, users, setUsers, sales, setSales, movements, setMovements, toasts, toast }}>
      {children}
    </Ctx.Provider>
  );
}
