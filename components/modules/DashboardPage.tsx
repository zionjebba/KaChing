"use client";

import { useMemo } from "react";
import { useApp } from "@/lib/context";
import {
  calcSaleTotal,
  fmt,
  SALES_CHART,
  MOVEMENT_DATA,
  CATEGORY_DATA,
} from "@/lib/data";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle,
  TrendingUp,
  ShoppingCart,
  Package,
  AlertCircle,
} from "lucide-react";
import { StatCard, Card, ChartTooltip, Alert, Badge } from "@/components/ui";

export default function DashboardPage() {
  const { products, sales } = useApp();

  const totalRevenue = useMemo(
    () => sales.reduce((s, sale) => s + calcSaleTotal(sale), 0),
    [sales],
  );
  const lowStock = useMemo(
    () => products.filter((p) => p.stock <= p.minStock),
    [products],
  );
  const stockData = useMemo(
    () =>
      products
        .slice(0, 6)
        .map((p) => ({
          name: p.name.split(" ")[0],
          stock: p.stock,
          min: p.minStock,
        })),
    [products],
  );

  return (
    <div className="p-8 space-y-6">
      {/* Low stock banner */}
      {lowStock.length > 0 && (
        <Alert variant="amber">
          <AlertTriangle size={15} className="flex-shrink-0 mt-0.5" />
          <span>
            <strong>
              {lowStock.length} product{lowStock.length > 1 ? "s" : ""}
            </strong>{" "}
            are at or below minimum stock —{" "}
            {lowStock.map((p) => p.name).join(", ")}.
          </span>
        </Alert>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Revenue"
          value={fmt(totalRevenue)}
          change="↑ 14.2% this month"
          changeType="pos"
          icon={<TrendingUp size={18} />}
          color="blue"
        />
        <StatCard
          label="Total Sales"
          value={sales.length}
          change="↑ 8% from last month"
          changeType="pos"
          icon={<ShoppingCart size={18} />}
          color="green"
        />
        <StatCard
          label="Low Stock Items"
          value={lowStock.length}
          change="Needs attention"
          changeType="warn"
          icon={<AlertTriangle size={18} />}
          color="amber"
        />
        <StatCard
          label="Total Products"
          value={products.length}
          change={`Across 4 categories`}
          changeType="neutral"
          icon={<Package size={18} />}
          color="indigo"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue trend */}
        <Card className="xl:col-span-2">
          <div className="px-6 pt-5 pb-2 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-zinc-900">Revenue & Sales Trend</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Last 7 months</p>
            </div>
          </div>
          <div className="px-6 pb-5">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={SALES_CHART}>
                <defs>
                  <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#gRev)"
                  name="Revenue $"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category pie */}
        <Card>
          <div className="px-6 pt-5 pb-2">
            <h3 className="font-bold text-zinc-900">Categories</h3>
            <p className="text-xs text-zinc-400 mt-0.5">By product count</p>
          </div>
          <div className="px-6">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={CATEGORY_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={68}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {CATEGORY_DATA.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="px-6 pb-5 space-y-2">
            {CATEGORY_DATA.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: c.color }}
                  />
                  <span className="text-zinc-500 text-xs">{c.name}</span>
                </div>
                <span className="text-xs font-bold text-zinc-700">
                  {c.value}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Stock levels */}
        <Card>
          <div className="px-6 pt-5 pb-2">
            <h3 className="font-bold text-zinc-900">Stock Levels</h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Current vs minimum threshold
            </p>
          </div>
          <div className="px-6 pb-5">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ChartTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar
                  dataKey="stock"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  name="Current"
                />
                <Bar
                  dataKey="min"
                  fill="#fde68a"
                  radius={[6, 6, 0, 0]}
                  name="Minimum"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent sales */}
        <Card>
          <div className="px-6 pt-5 pb-3 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-zinc-900">Recent Sales</h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Latest transactions
              </p>
            </div>
          </div>
          <div className="divide-y divide-zinc-50">
            {sales.slice(0, 5).map((s) => (
              <div
                key={s.id}
                className="px-6 py-3 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-800">
                    {s.customer}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {s.id} · {s.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-zinc-900">
                    {fmt(calcSaleTotal(s))}
                  </p>
                  <Badge variant={s.status === "Paid" ? "green" : "amber"}>
                    {s.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
