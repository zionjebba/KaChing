"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/lib/context";
import { StockMovement } from "@/lib/data";
import { Plus, Minus, AlertTriangle, Layers, CheckCircle, AlertCircle } from "lucide-react";
import {
  Card, Table, Tr, Td, Badge, Button, SearchInput, Modal,
  Input, Alert, EmptyState, StatCard, ProgressBar,
} from "@/components/ui";

function AdjustModal({
  product, type, onSave, onClose,
}: {
  product: { id: number; name: string; stock: number };
  type: "incoming" | "outgoing";
  onSave: (qty: number, note: string) => void;
  onClose: () => void;
}) {
  const [qty, setQty]   = useState("");
  const [note, setNote] = useState("");
  const preview = type === "incoming" ? product.stock + (+qty || 0) : Math.max(0, product.stock - (+qty || 0));

  return (
    <Modal
      title={`${type === "incoming" ? "Add Stock" : "Remove Stock"} — ${product.name}`}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant={type === "incoming" ? "success" : "danger"} onClick={() => { if (+qty > 0) onSave(+qty, note); }}>
            {type === "incoming" ? "Add Stock" : "Remove Stock"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input
          label="Quantity *"
          type="number" min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          placeholder="Enter quantity"
          autoFocus
        />
        <Input
          label="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Reason for adjustment…"
        />
        <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-700">
          Current: <strong>{product.stock}</strong> → After: <strong>{preview}</strong>
        </div>
      </div>
    </Modal>
  );
}

export default function InventoryPage() {
  const { products, setProducts, movements, setMovements, toast } = useApp();
  const [search, setSearch]   = useState("");
  const [modal, setModal]     = useState<{ product: typeof products[0]; type: "incoming" | "outgoing" } | null>(null);

  const lowStock = useMemo(() => products.filter((p) => p.stock <= p.minStock), [products]);
  const filtered = useMemo(() =>
    products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())),
    [products, search]);

  const adjust = (qty: number, note: string) => {
    if (!modal) return;
    const { product, type } = modal;
    if (type === "outgoing" && product.stock < qty) { toast("Insufficient stock!"); return; }
    const newStock = type === "incoming" ? product.stock + qty : product.stock - qty;
    setProducts((prev) => prev.map((p) => p.id === product.id ? { ...p, stock: newStock } : p));
    setMovements((prev) => [{
      id: Date.now(), productId: product.id, productName: product.name, type, qty, note, date: new Date().toISOString(),
    } as StockMovement, ...prev]);
    toast(`Stock ${type === "incoming" ? "added to" : "removed from"} ${product.name}`);
    setModal(null);
  };

  return (
    <div className="p-8 space-y-6">
      {lowStock.length > 0 && (
        <Alert variant="amber">
          <AlertTriangle size={15} className="flex-shrink-0 mt-0.5" />
          <span><strong>{lowStock.length} item{lowStock.length > 1 ? "s" : ""}</strong> need restocking: {lowStock.map((p) => p.name).join(", ")}</span>
        </Alert>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total SKUs"    value={products.length} change="Products tracked" changeType="neutral" icon={<Layers size={18} />}       color="blue"   />
        <StatCard label="Healthy Stock" value={products.filter((p) => p.stock > p.minStock).length} change="Above minimum" changeType="pos" icon={<CheckCircle size={18} />} color="green" />
        <StatCard label="Low Stock"     value={lowStock.length}    change="Below minimum"  changeType="warn"    icon={<AlertTriangle size={18} />} color="amber"  />
        <StatCard label="Adjustments"   value={movements.length}   change="This session"   changeType="neutral" icon={<AlertCircle size={18} />}   color="indigo" />
      </div>

      {/* Products table */}
      <Card>
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <h3 className="font-bold text-zinc-900">All Products</h3>
          <SearchInput value={search} onChange={setSearch} />
        </div>
        <Table headers={["Product", "SKU", "Stock Level", "Status", "Actions"]}>
          {filtered.map((p) => {
            const barColor = p.stock === 0 ? "red" : p.stock <= p.minStock ? "amber" : "green";
            return (
              <Tr key={p.id}>
                <Td><span className="font-semibold text-zinc-900">{p.name}</span></Td>
                <Td><code className="text-xs bg-zinc-100 px-2 py-0.5 rounded font-mono text-zinc-600">{p.sku}</code></Td>
                <Td>
                  <div className="min-w-[140px] space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-500">
                      <span className="font-bold text-zinc-900">{p.stock}</span>
                      <span>min {p.minStock}</span>
                    </div>
                    <ProgressBar value={p.stock} max={Math.max(p.minStock * 4, 1)} color={barColor} />
                  </div>
                </Td>
                <Td>
                  {p.stock === 0 ? <Badge variant="red">Out</Badge> : p.stock <= p.minStock ? <Badge variant="amber">Low</Badge> : <Badge variant="green">OK</Badge>}
                </Td>
                <Td>
                  <div className="flex gap-2">
                    <Button variant="success" size="sm" onClick={() => setModal({ product: p, type: "incoming" })}>
                      <Plus size={13} /> Add
                    </Button>
                    <Button variant="outline" size="sm" disabled={p.stock === 0} onClick={() => setModal({ product: p, type: "outgoing" })}>
                      <Minus size={13} /> Remove
                    </Button>
                  </div>
                </Td>
              </Tr>
            );
          })}
        </Table>
      </Card>

      {/* Movement history */}
      {movements.length > 0 && (
        <Card>
          <div className="px-6 py-4 border-b border-zinc-100">
            <h3 className="font-bold text-zinc-900">Stock Movement History</h3>
          </div>
          <Table headers={["Date & Time", "Product", "Type", "Quantity", "Note"]}>
            {movements.map((m) => (
              <Tr key={m.id}>
                <Td><span className="text-zinc-400 text-xs">{new Date(m.date).toLocaleString()}</span></Td>
                <Td><span className="font-semibold text-zinc-800">{m.productName}</span></Td>
                <Td>{m.type === "incoming" ? <Badge variant="green">↑ Incoming</Badge> : <Badge variant="red">↓ Outgoing</Badge>}</Td>
                <Td><span className="font-mono font-bold text-zinc-900">{m.type === "incoming" ? "+" : "-"}{m.qty}</span></Td>
                <Td><span className="text-zinc-400 text-xs">{m.note || "—"}</span></Td>
              </Tr>
            ))}
          </Table>
        </Card>
      )}

      {modal && <AdjustModal product={modal.product} type={modal.type} onSave={adjust} onClose={() => setModal(null)} />}
    </div>
  );
}
