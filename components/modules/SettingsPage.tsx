"use client";

import { useState } from "react";
import { useApp } from "@/lib/context";
import { Card, Input, Select, Textarea, Button, Toggle } from "@/components/ui";

const TABS = [
  { id: "company",       label: "Company Profile" },
  { id: "tax",           label: "Tax & Discounts" },
  { id: "notifications", label: "Notifications"   },
  { id: "security",      label: "Security"         },
];

export default function SettingsPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState("company");

  const [company, setCompany] = useState({ name: "StockWise Co.", email: "info@stockwise.com", phone: "+1 (555) 000-0000", address: "123 Business Ave, City, ST 00000", currency: "USD" });
  const [tax, setTax]   = useState({ name: "Sales Tax", rate: "8" });
  const [notifs, setNotifs] = useState({ lowStock: true, dailySummary: false, weeklyReport: true });
  const setC = (k: string, v: string) => setCompany((p) => ({ ...p, [k]: v }));
  const setT = (k: string, v: string) => setTax((p) => ({ ...p, [k]: v }));

  return (
    <div className="p-8">
      <div className="flex gap-6 items-start">
        {/* Side nav */}
        <div className="w-48 flex-shrink-0">
          <nav className="flex flex-col gap-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${tab === t.id ? "bg-blue-50 text-blue-700 font-semibold" : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"}`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {tab === "company" && (
            <Card>
              <div className="px-6 py-5 border-b border-zinc-100">
                <h3 className="font-bold text-zinc-900">Company Profile</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Update your company information and branding</p>
              </div>
              <div className="p-6 space-y-5">
                {/* Logo upload */}
                <div>
                  <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide block mb-2">Company Logo</label>
                  <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all group">
                    <svg className="w-6 h-6 text-zinc-300 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    <span className="text-[10px] text-zinc-400 group-hover:text-blue-400 mt-1 transition-colors">Upload</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Company Name" value={company.name} onChange={(e) => setC("name", e.target.value)} />
                  <Input label="Email" type="email" value={company.email} onChange={(e) => setC("email", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Phone" value={company.phone} onChange={(e) => setC("phone", e.target.value)} />
                  <Select label="Currency" value={company.currency} onChange={(e) => setC("currency", e.target.value)}>
                    <option>USD</option><option>EUR</option><option>GBP</option><option>GHS</option>
                  </Select>
                </div>
                <Textarea label="Address" value={company.address} onChange={(e) => setC("address", e.target.value)} rows={3} />
                <div className="flex gap-3">
                  <Button onClick={() => toast("Company settings saved!")}>Save Changes</Button>
                  <Button variant="outline" onClick={() => toast("Changes discarded.")}>Reset</Button>
                </div>
              </div>
            </Card>
          )}

          {tab === "tax" && (
            <Card>
              <div className="px-6 py-5 border-b border-zinc-100">
                <h3 className="font-bold text-zinc-900">Tax & Discount Configuration</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Configure default tax rates applied to sales</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Tax Name" value={tax.name} onChange={(e) => setT("name", e.target.value)} placeholder="e.g. Sales Tax" />
                  <Input label="Default Rate (%)" type="number" min="0" max="100" value={tax.rate} onChange={(e) => setT("rate", e.target.value)} />
                </div>
                <Button onClick={() => toast("Tax settings saved!")}>Save Tax Settings</Button>
              </div>
            </Card>
          )}

          {tab === "notifications" && (
            <Card>
              <div className="px-6 py-5 border-b border-zinc-100">
                <h3 className="font-bold text-zinc-900">Notification Preferences</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Control what email alerts you receive</p>
              </div>
              <div className="divide-y divide-zinc-50">
                {([
                  ["lowStock",      "Low stock email alerts",  "Get notified when products fall below minimum stock levels"],
                  ["dailySummary",  "Daily sales summary",     "Receive a daily digest of all sales activity"],
                  ["weeklyReport",  "Weekly report",           "Get a weekly performance overview every Monday"],
                ] as const).map(([key, label, desc]) => (
                  <div key={key} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="font-semibold text-sm text-zinc-900">{label}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{desc}</p>
                    </div>
                    <Toggle checked={notifs[key]} onChange={(v) => setNotifs((p) => ({ ...p, [key]: v }))} />
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-zinc-100">
                <Button onClick={() => toast("Notification preferences saved!")}>Save Preferences</Button>
              </div>
            </Card>
          )}

          {tab === "security" && (
            <Card>
              <div className="px-6 py-5 border-b border-zinc-100">
                <h3 className="font-bold text-zinc-900">Security Settings</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Update your password and account security</p>
              </div>
              <div className="p-6 space-y-4">
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" />
                <Button onClick={() => toast("Password updated successfully!")}>Update Password</Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
