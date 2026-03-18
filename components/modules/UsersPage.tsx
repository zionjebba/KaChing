"use client";

import { useState, useMemo } from "react";
import { useApp } from "@/lib/context";
import { User, ROLES } from "@/lib/data";
import { Pencil, Trash2, Plus, Users } from "lucide-react";
import {
  Card, Table, Tr, Td, Badge, Button, SearchInput,
  Modal, Input, Select, ConfirmModal, EmptyState,
} from "@/components/ui";

function UserModal({ user, onSave, onClose }: { user?: User; onSave: (u: User) => void; onClose: () => void }) {
  const [form, setForm] = useState<Partial<User>>(user ?? { role: "Sales", status: "Active" });
  const set = (k: keyof User, v: any) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <Modal
      title={user ? "Edit User" : "Add User"}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => {
            if (!form.name || !form.email) return;
            onSave({ id: form.id ?? Date.now(), name: form.name!, email: form.email!, role: form.role ?? "Sales", status: form.status ?? "Active", lastLogin: form.lastLogin ?? "Never" });
          }}>
            {user ? "Save Changes" : "Add User"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input label="Full Name *" value={form.name ?? ""} onChange={(e) => set("name", e.target.value)} placeholder="Jane Smith" />
        <Input label="Email *" type="email" value={form.email ?? ""} onChange={(e) => set("email", e.target.value)} placeholder="jane@company.com" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Role" value={form.role ?? "Sales"} onChange={(e) => set("role", e.target.value as any)}>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </Select>
          <Select label="Status" value={form.status ?? "Active"} onChange={(e) => set("status", e.target.value as any)}>
            <option>Active</option>
            <option>Inactive</option>
          </Select>
        </div>
      </div>
    </Modal>
  );
}

const roleVariant: Record<string, "blue" | "green" | "gray" | "indigo"> = {
  Admin: "blue", Manager: "green", Sales: "gray", Viewer: "indigo",
};

export default function UsersPage() {
  const { users, setUsers, toast } = useApp();
  const [search, setSearch]     = useState("");
  const [modal, setModal]       = useState<User | null | "new">(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = useMemo(() =>
    users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    ), [users, search]);

  const save = (u: User) => {
    setUsers((prev) => prev.some((x) => x.id === u.id) ? prev.map((x) => x.id === u.id ? u : x) : [u, ...prev]);
    setModal(null);
    toast(modal === "new" ? "User added!" : "User updated!");
  };

  const del = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeleteId(null);
    toast("User removed.");
  };

  return (
    <div className="p-8">
      <Card>
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <SearchInput value={search} onChange={setSearch} placeholder="Search users…" />
          <Button size="sm" onClick={() => setModal("new")}><Plus size={14} /> Add User</Button>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={<Users size={22} />} title="No users found" />
        ) : (
          <Table headers={["User", "Email", "Role", "Status", "Last Login", "Actions"]}>
            {filtered.map((u) => (
              <Tr key={u.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {u.name[0]}
                    </div>
                    <span className="font-semibold text-zinc-900">{u.name}</span>
                  </div>
                </Td>
                <Td><span className="text-zinc-500 text-sm">{u.email}</span></Td>
                <Td><Badge variant={roleVariant[u.role] ?? "gray"}>{u.role}</Badge></Td>
                <Td><Badge variant={u.status === "Active" ? "green" : "gray"}>{u.status}</Badge></Td>
                <Td><span className="text-zinc-400 text-xs">{u.lastLogin}</span></Td>
                <Td>
                  <div className="flex gap-1.5">
                    <Button variant="ghost" size="sm" onClick={() => setModal(u)}><Pencil size={13} /> Edit</Button>
                    <Button variant="outline" size="sm" className="!text-red-500 hover:!bg-red-50" onClick={() => setDeleteId(u.id)}><Trash2 size={13} /></Button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      {modal !== null && (
        <UserModal
          user={modal === "new" ? undefined : modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
      {deleteId && (
        <ConfirmModal
          title="Remove User?"
          message="This will permanently remove the user account and their access to the system."
          onConfirm={() => del(deleteId)}
          onClose={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
