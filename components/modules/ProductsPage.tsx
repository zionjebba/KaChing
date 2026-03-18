"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/lib/context";
import { Product, CATEGORIES, fmt } from "@/lib/data";
import { Pencil, Package, Trash2, Plus } from "lucide-react";
import {
  Card, Table, Tr, Td, Badge, Button, SearchInput, Modal,
  Input, Select, ConfirmModal, EmptyState, ProgressBar,
} from "@/components/ui";

/* ── Modal form ── */
function ProductModal({ product, onSave, onClose }: { product?: Product; onSave: (p: Product) => void; onClose: () => void }) {
  const [form, setForm] = useState<Partial<Product>>(product ?? { category: "Electronics" });
  const set = (k: keyof Product, v: any) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <Modal
      title={product ? "Edit Product" : "Add Product"}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => {
            if (!form.name || !form.sku || !form.price) return;
            onSave({ id: form.id ?? Date.now(), name: form.name!, sku: form.sku!, category: form.category ?? "Electronics", price: +form.price!, stock: +(form.stock ?? 0), minStock: +(form.minStock ?? 0) });
          }}>
            {product ? "Save Changes" : "Add Product"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input label="Product Name *" value={form.name ?? ""} onChange={(e) => set("name", e.target.value)} placeholder="e.g. HP Laptop 15" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="SKU *" value={form.sku ?? ""} onChange={(e) => set("sku", e.target.value)} placeholder="LP-001" />
          <Select label="Category" value={form.category ?? "Electronics"} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Price ($) *" type="number" min="0" step="0.01" value={form.price ?? ""} onChange={(e) => set("price", e.target.value)} placeholder="0.00" />
          <Input label="Stock" type="number" min="0" value={form.stock ?? ""} onChange={(e) => set("stock", e.target.value)} placeholder="0" />
        </div>
        <Input label="Min Stock Level" type="number" min="0" value={form.minStock ?? ""} onChange={(e) => set("minStock", e.target.value)} placeholder="5" />
      </div>
    </Modal>
  );
}

/* ── Stock status badge ── */
function StockBadge({ product }: { product: Product }) {
  if (product.stock === 0) return <Badge variant="red">Out of Stock</Badge>;
  if (product.stock <= product.minStock) return <Badge variant="amber">Low Stock</Badge>;
  return <Badge variant="green">In Stock</Badge>;
}

/* ── Main ── */
export default function ProductsPage() {
  const { products, setProducts, toast } = useApp();
  const [search, setSearch]       = useState("");
  const [category, setCategory]   = useState("All");
  const [modal, setModal]         = useState<Product | null | "new">(null);
  const [deleteId, setDeleteId]   = useState<number | null>(null);

  const filtered = useMemo(() =>
    products.filter((p) =>
      (category === "All" || p.category === category) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    ), [products, search, category]);

  const save = (p: Product) => {
    setProducts((prev) => prev.some((x) => x.id === p.id) ? prev.map((x) => x.id === p.id ? p : x) : [p, ...prev]);
    setModal(null);
    toast(modal === "new" ? "Product added!" : "Product updated!");
  };

  const del = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteId(null);
    toast("Product deleted.");
  };

  return (
    <div className="p-8">
      <Card>
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2 flex-wrap flex-1">
            <SearchInput value={search} onChange={setSearch} placeholder="Search products…" />
            <div className="flex gap-1.5 flex-wrap">
              {["All", ...CATEGORIES].map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${category === c ? "bg-blue-600 text-white shadow-sm" : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <Button size="sm" onClick={() => setModal("new")}>
            <Plus size={14} /> Add Product
          </Button>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState icon={<Package size={22} />} title="No products found" subtitle={search ? "Try a different term" : "Add your first product"} />
        ) : (
          <Table headers={["Product", "SKU", "Category", "Price", "Stock", "Status", "Actions"]}>
            {filtered.map((p) => {
              const pct = Math.min(100, (p.stock / Math.max(p.minStock * 4, 1)) * 100);
              const barColor = p.stock === 0 ? "red" : p.stock <= p.minStock ? "amber" : "green";
              return (
                <Tr key={p.id}>
                  <Td><span className="font-semibold text-zinc-900">{p.name}</span></Td>
                  <Td><code className="text-xs bg-zinc-100 px-2 py-0.5 rounded font-mono text-zinc-600">{p.sku}</code></Td>
                  <Td><span className="text-zinc-500 text-xs">{p.category}</span></Td>
                  <Td><span className="font-mono text-sm font-semibold">{fmt(p.price)}</span></Td>
                  <Td>
                    <div className="flex flex-col gap-1.5 min-w-[80px]">
                      <span className="text-sm font-bold text-zinc-800">{p.stock}</span>
                      <ProgressBar value={p.stock} max={Math.max(p.minStock * 4, 1)} color={barColor} />
                    </div>
                  </Td>
                  <Td><StockBadge product={p} /></Td>
                  <Td>
                    <div className="flex gap-1.5">
                      <Button variant="ghost" size="sm" onClick={() => setModal(p)}>
                        <Pencil size={13} /> Edit
                      </Button>
                      <Button variant="outline" size="sm" className="!text-red-500 hover:!bg-red-50" onClick={() => setDeleteId(p.id)}>
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </Td>
                </Tr>
              );
            })}
          </Table>
        )}
      </Card>

      {modal !== null && (
        <ProductModal
          product={modal === "new" ? undefined : modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
      {deleteId && (
        <ConfirmModal
          title="Delete Product?"
          message="This action cannot be undone. The product and all associated data will be permanently removed."
          onConfirm={() => del(deleteId)}
          onClose={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
