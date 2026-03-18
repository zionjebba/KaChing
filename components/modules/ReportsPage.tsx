"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/lib/context";
import { calcSaleTotal, fmt } from "@/lib/data";
import { Download, TrendingUp, ShoppingCart, AlertTriangle, Package, BarChart3 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Card, Table, Tr, Td, Badge, Button, StatCard, EmptyState, Alert, ChartTooltip } from "@/components/ui";

export default function ReportsPage() {
  const { products, sales } = useApp();
  const [dateFrom, setDateFrom] = useState("2025-01-01");
  const [dateTo, setDateTo]     = useState("2025-12-31");

  const filtered   = useMemo(() => sales.filter((s) => s.date >= dateFrom && s.date <= dateTo), [sales, dateFrom, dateTo]);
  const totalRev   = useMemo(() => filtered.reduce((a, s) => a + calcSaleTotal(s), 0), [filtered]);
  const avgOrder   = filtered.length ? totalRev / filtered.length : 0;
  const lowStock   = useMemo(() => products.filter((p) => p.stock <= p.minStock), [products]);

  const topProducts = useMemo(() => {
    const map: Record<number, number> = {};
    sales.forEach((s) => s.items.forEach((i) => { map[i.productId] = (map[i.productId] ?? 0) + i.qty; }));
    return Object.entries(map)
      .map(([id, qty]) => ({ name: products.find((p) => p.id === +id)?.name ?? id, qty }))
      .sort((a, b) => (b.qty as number) - (a.qty as number))
      .slice(0, 5);
  }, [sales, products]);

  return (
    <div className="p-8 space-y-6">
      {/* Filters */}
      <Card>
        <div className="px-6 py-4 flex flex-wrap items-center gap-4">
          <span className="text-sm font-semibold text-zinc-700">Date Range:</span>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
            className="px-3 py-2 text-sm border border-zinc-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
          <span className="text-zinc-400 text-sm">to</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)}
            className="px-3 py-2 text-sm border border-zinc-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" size="sm"><Download size={13} /> Export CSV</Button>
            <Button variant="outline" size="sm"><Download size={13} /> Export PDF</Button>
          </div>
        </div>
      </Card>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Period Revenue"   value={fmt(totalRev)}  change={`${filtered.length} invoices`} changeType="pos"     icon={<TrendingUp size={18}   />} color="blue"   />
        <StatCard label="Avg Order Value"  value={fmt(avgOrder)}  change="Per invoice"                   changeType="neutral" icon={<ShoppingCart size={18} />} color="green"  />
        <StatCard label="Low Stock Items"  value={lowStock.length} change="Needs restocking"             changeType="warn"    icon={<AlertTriangle size={18}/>} color="amber"  />
        <StatCard label="Active Products"  value={products.filter((p) => p.stock > 0).length} change={`of ${products.length} total`} changeType="neutral" icon={<Package size={18}/>} color="indigo" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Top products */}
        <Card>
          <div className="px-6 pt-5 pb-2">
            <h3 className="font-bold text-zinc-900">Top Selling Products</h3>
            <p className="text-xs text-zinc-400 mt-0.5">By units sold (all time)</p>
          </div>
          <div className="px-6 pb-5">
            {topProducts.length === 0 ? (
              <EmptyState icon={<BarChart3 size={20} />} title="No data available" />
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={topProducts} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#a1a1aa" }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 11, fill: "#71717a" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="qty" fill="#3b82f6" radius={[0, 6, 6, 0]} name="Units Sold" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        {/* Low stock */}
        <Card>
          <div className="px-6 pt-5 pb-2">
            <h3 className="font-bold text-zinc-900">Low Stock Alert</h3>
            <p className="text-xs text-zinc-400 mt-0.5">Products needing restock</p>
          </div>
          <div className="px-6 pb-5">
            {lowStock.length === 0 ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 mb-3">
                  <Package size={20} />
                </div>
                <p className="font-semibold text-zinc-800">All stocked up!</p>
                <p className="text-sm text-zinc-400">No products need restocking.</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-50">
                {lowStock.map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-semibold text-sm text-zinc-800">{p.name}</p>
                      <p className="text-xs text-zinc-400">Min threshold: {p.minStock}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm ${p.stock === 0 ? "text-red-600" : "text-amber-600"}`}>{p.stock} left</p>
                      {p.stock === 0 ? <Badge variant="red">Out</Badge> : <Badge variant="amber">Low</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Sales table */}
      <Card>
        <div className="px-6 py-4 border-b border-zinc-100">
          <h3 className="font-bold text-zinc-900">Sales Report — {dateFrom} to {dateTo}</h3>
        </div>
        {filtered.length === 0 ? (
          <EmptyState icon={<BarChart3 size={22} />} title="No sales in this date range" />
        ) : (
          <Table headers={["Invoice", "Date", "Customer", "Discount", "Tax", "Total", "Status"]}>
            {filtered.map((s) => (
              <Tr key={s.id}>
                <Td><code className="text-xs bg-zinc-100 px-2 py-0.5 rounded font-mono">{s.id}</code></Td>
                <Td><span className="text-zinc-400 text-xs">{s.date}</span></Td>
                <Td><span className="font-semibold text-zinc-900">{s.customer}</span></Td>
                <Td><span className="text-sm text-zinc-500">{s.discount}%</span></Td>
                <Td><span className="text-sm text-zinc-500">{s.tax}%</span></Td>
                <Td><span className="font-mono font-bold text-zinc-900">{fmt(calcSaleTotal(s))}</span></Td>
                <Td><Badge variant={s.status === "Paid" ? "green" : "amber"}>{s.status}</Badge></Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
