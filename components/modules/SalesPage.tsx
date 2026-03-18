"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/lib/context";
import { Sale, calcSaleTotal, fmt } from "@/lib/data";
import { Plus, Eye, Download, X, Minus, ShoppingCart } from "lucide-react";
import {
  Card, Table, Tr, Td, Badge, Button, SearchInput, Input, EmptyState,
} from "@/components/ui";

/* ── Cart UI ── */
function NewSaleView({ onDone }: { onDone: () => void }) {
  const { products, sales, setSales, toast } = useApp();
  const [search, setSearch]   = useState("");
  const [cart, setCart]       = useState<{ productId: number; qty: number; price: number; name: string }[]>([]);
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState(0);
  const [tax, setTax]           = useState(8);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) && p.stock > 0);

  const addToCart = (p: typeof products[0]) =>
    setCart((prev) => {
      const ex = prev.find((c) => c.productId === p.id);
      return ex ? prev.map((c) => c.productId === p.id ? { ...c, qty: c.qty + 1 } : c) : [...prev, { productId: p.id, qty: 1, price: p.price, name: p.name }];
    });

  const setQty = (id: number, q: number) => {
    if (q < 1) { setCart((prev) => prev.filter((c) => c.productId !== id)); return; }
    setCart((prev) => prev.map((c) => c.productId === id ? { ...c, qty: q } : c));
  };

  const subtotal   = cart.reduce((s, c) => s + c.qty * c.price, 0);
  const discounted = subtotal * (1 - discount / 100);
  const total      = discounted * (1 + tax / 100);

  const place = () => {
    if (!customer || !cart.length) return;
    const sale: Sale = {
      id: `INV-${String(sales.length + 5).padStart(3, "0")}`,
      date: new Date().toISOString().slice(0, 10),
      customer, items: cart.map(({ productId, qty, price }) => ({ productId, qty, price })),
      discount, tax, status: "Paid",
    };
    setSales((prev) => [sale, ...prev]);
    toast("Sale recorded successfully!");
    onDone();
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="outline" onClick={onDone}><X size={14} /> Cancel</Button>
        <h2 className="font-bold text-zinc-900 text-lg">New Sale</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Product picker */}
        <Card>
          <div className="px-6 py-4 border-b border-zinc-100">
            <h3 className="font-bold text-zinc-900 mb-3">Select Products</h3>
            <SearchInput value={search} onChange={setSearch} placeholder="Search products…" />
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => addToCart(p)}
                className="text-left p-3.5 rounded-xl border border-zinc-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all group"
              >
                <p className="font-semibold text-sm text-zinc-900 group-hover:text-blue-700">{p.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5 font-mono">{fmt(p.price)} · {p.stock} in stock</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Order summary */}
        <div className="sticky top-20">
          <Card>
            <div className="px-5 py-4 border-b border-zinc-100">
              <h3 className="font-bold text-zinc-900">Order Summary</h3>
            </div>
            <div className="px-5 py-4 space-y-4">
              <Input label="Customer Name *" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="e.g. Acme Corp" />
              <hr className="border-zinc-100" />

              {/* Cart items */}
              {cart.length === 0 ? (
                <div className="text-center py-6 text-sm text-zinc-400">No items yet — click a product to add</div>
              ) : (
                <div className="space-y-2.5">
                  {cart.map((c) => (
                    <div key={c.productId} className="flex items-center gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-zinc-800 truncate">{c.name}</p>
                        <p className="text-xs text-zinc-400 font-mono">{fmt(c.price)}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setQty(c.productId, c.qty - 1)} className="w-6 h-6 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-500 hover:bg-zinc-100 transition-colors">
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{c.qty}</span>
                        <button onClick={() => setQty(c.productId, c.qty + 1)} className="w-6 h-6 rounded-md border border-zinc-200 flex items-center justify-center text-zinc-500 hover:bg-zinc-100 transition-colors">
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-xs font-bold font-mono text-zinc-800 min-w-[60px] text-right">{fmt(c.qty * c.price)}</span>
                    </div>
                  ))}
                </div>
              )}

              {cart.length > 0 && (
                <>
                  <hr className="border-zinc-100" />
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Discount %" type="number" min="0" max="100" value={String(discount)} onChange={(e) => setDiscount(+e.target.value)} />
                    <Input label="Tax %" type="number" min="0" max="100" value={String(tax)} onChange={(e) => setTax(+e.target.value)} />
                  </div>
                  <div className="space-y-1.5 text-sm pt-1">
                    <div className="flex justify-between text-zinc-500"><span>Subtotal</span><span className="font-mono">{fmt(subtotal)}</span></div>
                    {discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount -{discount}%</span><span className="font-mono">-{fmt(subtotal * discount / 100)}</span></div>}
                    <div className="flex justify-between text-zinc-500"><span>Tax {tax}%</span><span className="font-mono">{fmt(discounted * tax / 100)}</span></div>
                    <hr className="border-zinc-100 my-2" />
                    <div className="flex justify-between font-black text-base text-zinc-900"><span>Total</span><span className="font-mono text-blue-600">{fmt(total)}</span></div>
                  </div>
                  <Button className="w-full !justify-center" disabled={!customer} onClick={place}>
                    Place Order
                  </Button>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ── Invoice view ── */
function InvoiceView({ sale, products, onClose }: { sale: Sale; products: any[]; onClose: () => void }) {
  const total = calcSaleTotal(sale);
  const sub   = sale.items.reduce((a, i) => a + i.qty * i.price, 0);
  return (
    <div className="p-8">
      <div className="flex gap-3 mb-6">
        <Button variant="outline" onClick={onClose}><X size={14} /> Close</Button>
        <Button><Download size={14} /> Download PDF</Button>
      </div>
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="p-8">
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="font-black text-2xl text-zinc-900">Stock<span className="text-blue-600">Wise</span></p>
                <p className="text-sm text-zinc-400 mt-1">123 Business Ave, City, ST 00000</p>
              </div>
              <div className="text-right">
                <p className="font-black text-2xl text-zinc-900 uppercase tracking-tight">Invoice</p>
                <p className="font-mono text-blue-600 mt-1">{sale.id}</p>
                <p className="text-sm text-zinc-400">{sale.date}</p>
              </div>
            </div>
            <div className="mb-8">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Bill To</p>
              <p className="font-bold text-zinc-900">{sale.customer}</p>
            </div>
            <table className="w-full text-sm mb-8">
              <thead>
                <tr className="border-b-2 border-zinc-100">
                  <th className="text-left pb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Item</th>
                  <th className="text-right pb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Qty</th>
                  <th className="text-right pb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Unit</th>
                  <th className="text-right pb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {sale.items.map((item, i) => {
                  const p = products.find((p) => p.id === item.productId);
                  return (
                    <tr key={i}>
                      <td className="py-3 font-medium text-zinc-800">{p?.name ?? "Product"}</td>
                      <td className="py-3 text-right font-mono text-zinc-500">{item.qty}</td>
                      <td className="py-3 text-right font-mono text-zinc-500">{fmt(item.price)}</td>
                      <td className="py-3 text-right font-mono font-semibold text-zinc-800">{fmt(item.qty * item.price)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex flex-col gap-2 items-end text-sm border-t border-zinc-100 pt-4">
              <div className="flex gap-16 text-zinc-500"><span>Subtotal</span><span className="font-mono">{fmt(sub)}</span></div>
              {sale.discount > 0 && <div className="flex gap-16 text-emerald-600"><span>Discount {sale.discount}%</span><span className="font-mono">-{fmt(sub * sale.discount / 100)}</span></div>}
              <div className="flex gap-16 text-zinc-500"><span>Tax {sale.tax}%</span><span className="font-mono">{fmt(sub * (1 - sale.discount / 100) * sale.tax / 100)}</span></div>
              <div className="flex gap-16 font-black text-lg text-zinc-900 border-t border-zinc-100 pt-3 mt-1 w-full justify-end">
                <span>Total</span><span className="font-mono text-blue-600">{fmt(total)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Main ── */
export default function SalesPage() {
  const { products, sales } = useApp();
  const [view, setView]     = useState<"list" | "new" | "invoice">("list");
  const [invoiceSale, setInvoiceSale] = useState<Sale | null>(null);

  if (view === "new") return <NewSaleView onDone={() => setView("list")} />;
  if (view === "invoice" && invoiceSale) return <InvoiceView sale={invoiceSale} products={products} onClose={() => setView("list")} />;

  return (
    <div className="p-8">
      <Card>
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <h3 className="font-bold text-zinc-900">Sales History</h3>
          <Button size="sm" onClick={() => setView("new")}><Plus size={14} /> New Sale</Button>
        </div>
        {sales.length === 0 ? (
          <EmptyState icon={<ShoppingCart size={22} />} title="No sales yet" subtitle="Create your first sale above" />
        ) : (
          <Table headers={["Invoice", "Date", "Customer", "Items", "Total", "Status", "Actions"]}>
            {sales.map((s) => (
              <Tr key={s.id}>
                <Td><code className="text-xs bg-zinc-100 px-2 py-0.5 rounded font-mono font-semibold">{s.id}</code></Td>
                <Td><span className="text-zinc-400 text-xs">{s.date}</span></Td>
                <Td><span className="font-semibold text-zinc-900">{s.customer}</span></Td>
                <Td><span className="text-zinc-500 text-sm">{s.items.reduce((a, i) => a + i.qty, 0)} items</span></Td>
                <Td><span className="font-mono font-bold text-zinc-900">{fmt(calcSaleTotal(s))}</span></Td>
                <Td><Badge variant={s.status === "Paid" ? "green" : "amber"}>{s.status}</Badge></Td>
                <Td>
                  <Button variant="ghost" size="sm" onClick={() => { setInvoiceSale(s); setView("invoice"); }}>
                    <Eye size={13} /> Invoice
                  </Button>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
