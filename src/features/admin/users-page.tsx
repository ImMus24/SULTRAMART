"use client";

import { useState } from "react";
import { Users as UsersIcon, Mail, Phone, Shield, Trash2, MoreHorizontal } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  status: "active" | "suspended";
  joined: string;
  orders: number;
}

const USERS: AdminUser[] = [
  { id: "u1", name: "Aulia Ramadhani", email: "aulia@example.com", role: "buyer", status: "active", joined: "2025-01-20", orders: 14 },
  { id: "u2", name: "Budi Purnomo", email: "budi@example.com", role: "seller", status: "active", joined: "2024-11-01", orders: 0 },
  { id: "u3", name: "Citra Lestari", email: "citra@example.com", role: "buyer", status: "active", joined: "2025-02-11", orders: 7 },
  { id: "u4", name: "Dewi Kusuma", email: "dewi@example.com", role: "buyer", status: "suspended", joined: "2024-12-05", orders: 2 },
  { id: "u5", name: "Eko Prasetyo", email: "eko@example.com", role: "seller", status: "active", joined: "2025-01-08", orders: 0 },
  { id: "u6", name: "Fajar Nugroho", email: "fajar@example.com", role: "buyer", status: "active", joined: "2025-03-02", orders: 3 },
];

export function AdminUsersPage() {
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = USERS.filter((u) => roleFilter === "all" || u.role === roleFilter);

  const columns: DataTableColumn<AdminUser>[] = [
    {
      key: "name",
      header: "Pengguna",
      render: (u) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-xs text-white">
              {u.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold">{u.name}</p>
            <p className="text-xs text-muted-foreground">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Peran",
      render: (u) => (
        <Badge variant={u.role === "admin" ? "gradient" : u.role === "seller" ? "soft-primary" : "outline"} className="capitalize">
          {u.role}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (u) => (
        <Badge variant={u.status === "active" ? "success" : "destructive"}>
          {u.status === "active" ? "Aktif" : "Ditangguhkan"}
        </Badge>
      ),
    },
    { key: "joined", header: "Bergabung", render: (u) => <span>{u.joined}</span> },
    { key: "orders", header: "Pesanan", render: (u) => <span>{u.orders}</span> },
    {
      key: "actions",
      header: "",
      render: (u) => (
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Blokir pengguna"
            className="text-destructive hover:text-destructive"
            onClick={() => toast.info(`Aksi ${u.name}`)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Menu" onClick={() => toast.info(`Opsi ${u.name}`)}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
            <UsersIcon className="h-6 w-6 text-primary" /> Pengguna
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola seluruh pengguna platform.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Semua Peran" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Peran</SelectItem>
              <SelectItem value="buyer">Pembeli</SelectItem>
              <SelectItem value="seller">Penjual</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(u) => u.id}
        searchPlaceholder="Cari nama / email..."
      />
    </div>
  );
}
