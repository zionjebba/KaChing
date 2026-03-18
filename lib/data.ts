export type Product = {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Sales" | "Viewer";
  status: "Active" | "Inactive";
  lastLogin: string;
};

export type SaleItem = { productId: number; qty: number; price: number };

export type Sale = {
  id: string;
  date: string;
  customer: string;
  items: SaleItem[];
  discount: number;
  tax: number;
  status: "Paid" | "Pending";
};

export type StockMovement = {
  id: number;
  productId: number;
  productName: string;
  type: "incoming" | "outgoing";
  qty: number;
  note: string;
  date: string;
};

export const CATEGORIES = ["Electronics", "Furniture", "Accessories", "Office Supplies"] as const;
export const ROLES = ["Admin", "Manager", "Sales", "Viewer"] as const;

export const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: "HP Laptop 15",     sku: "LP-001", category: "Electronics",     price: 899.99,  stock: 22, minStock: 5 },
  { id: 2, name: "iPhone 15 Pro",    sku: "PH-002", category: "Electronics",     price: 1199.99, stock: 4,  minStock: 8 },
  { id: 3, name: "Ergonomic Chair",  sku: "CH-003", category: "Furniture",       price: 349.99,  stock: 14, minStock: 3 },
  { id: 4, name: "Standing Desk",    sku: "DS-004", category: "Furniture",       price: 599.99,  stock: 7,  minStock: 2 },
  { id: 5, name: "Wireless Mouse",   sku: "MS-005", category: "Accessories",     price: 49.99,   stock: 38, minStock: 10 },
  { id: 6, name: "USB-C Hub 7-in-1", sku: "HB-006", category: "Accessories",     price: 79.99,   stock: 3,  minStock: 5 },
  { id: 7, name: "Printer Toner",    sku: "PT-007", category: "Office Supplies", price: 39.99,   stock: 0,  minStock: 4 },
  { id: 8, name: "Dell 27\" Monitor",sku: "MN-008", category: "Electronics",     price: 429.99,  stock: 11, minStock: 3 },
];

export const INITIAL_USERS: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@store.com", role: "Admin",   status: "Active",   lastLogin: "2025-02-26" },
  { id: 2, name: "Bob Martinez",  email: "bob@store.com",   role: "Manager", status: "Active",   lastLogin: "2025-02-25" },
  { id: 3, name: "Carol White",   email: "carol@store.com", role: "Sales",   status: "Active",   lastLogin: "2025-02-24" },
  { id: 4, name: "David Kim",     email: "david@store.com", role: "Sales",   status: "Inactive", lastLogin: "2025-01-15" },
];

export const INITIAL_SALES: Sale[] = [
  { id: "INV-001", date: "2025-02-26", customer: "Acme Corp",    items: [{ productId: 1, qty: 2, price: 899.99 }],                                              discount: 5,  tax: 8, status: "Paid" },
  { id: "INV-002", date: "2025-02-25", customer: "BlueSky LLC",  items: [{ productId: 5, qty: 5, price: 49.99 }, { productId: 6, qty: 2, price: 79.99 }],       discount: 0,  tax: 8, status: "Paid" },
  { id: "INV-003", date: "2025-02-24", customer: "TechStart Inc", items: [{ productId: 2, qty: 1, price: 1199.99 }],                                            discount: 10, tax: 8, status: "Pending" },
  { id: "INV-004", date: "2025-02-23", customer: "Office Plus",  items: [{ productId: 3, qty: 3, price: 349.99 }, { productId: 4, qty: 1, price: 599.99 }],     discount: 8,  tax: 8, status: "Paid" },
];

export const calcSaleTotal = (sale: Sale) => {
  const sub = sale.items.reduce((s, i) => s + i.qty * i.price, 0);
  return sub * (1 - sale.discount / 100) * (1 + sale.tax / 100);
};

export const fmt = (n: number) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const SALES_CHART = [
  { month: "Aug", revenue: 28400, sales: 32 },
  { month: "Sep", revenue: 37800, sales: 41 },
  { month: "Oct", revenue: 34200, sales: 38 },
  { month: "Nov", revenue: 48600, sales: 52 },
  { month: "Dec", revenue: 62400, sales: 68 },
  { month: "Jan", revenue: 45100, sales: 49 },
  { month: "Feb", revenue: 51800, sales: 56 },
];

export const MOVEMENT_DATA = [
  { day: "Mon", incoming: 42, outgoing: 28 },
  { day: "Tue", incoming: 35, outgoing: 45 },
  { day: "Wed", incoming: 58, outgoing: 32 },
  { day: "Thu", incoming: 29, outgoing: 51 },
  { day: "Fri", incoming: 67, outgoing: 38 },
  { day: "Sat", incoming: 22, outgoing: 19 },
  { day: "Sun", incoming: 15, outgoing: 12 },
];

export const CATEGORY_DATA = [
  { name: "Electronics",     value: 45, color: "#3b82f6" },
  { name: "Furniture",       value: 21, color: "#0ea5e9" },
  { name: "Accessories",     value: 26, color: "#6366f1" },
  { name: "Office Supplies", value: 8,  color: "#a78bfa" },
];
