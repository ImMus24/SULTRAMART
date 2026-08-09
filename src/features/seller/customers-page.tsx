"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, Users as UsersIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/format";

const CUSTOMERS = [
  { id: "c1", name: "Ani Rahmawati", city: "Jakarta", orders: 12, spent: 2450000, lastOrder: "2025-03-14" },
  { id: "c2", name: "Budi Santoso", city: "Bandung", orders: 8, spent: 1520000, lastOrder: "2025-03-11" },
  { id: "c3", name: "Citra Lestari", city: "Surabaya", orders: 6, spent: 980000, lastOrder: "2025-03-08" },
  { id: "c4", name: "Dewi Kusuma", city: "Yogyakarta", orders: 5, spent: 720000, lastOrder: "2025-03-05" },
  { id: "c5", name: "Eko Prasetyo", city: "Makassar", orders: 3, spent: 450000, lastOrder: "2025-02-28" },
];

const MESSAGES = [
  { id: "m1", from: "Ani Rahmawati", time: "10:24", content: "Halo, apakah kain tenun bisa dikirim hari ini?", unread: true },
  { id: "m2", from: "Budi Santoso", time: "09:10", content: "Terima kasih, pesanan sudah saya terima 👍", unread: false },
  { id: "m3", from: "Citra Lestari", time: "Kemarin", content: "Apakah ada stok ukuran besar?", unread: true },
];

export function SellerCustomersPage() {
  const [activeCustomer, setActiveCustomer] = useState(CUSTOMERS[0]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pelanggan</h1>
        <p className="mt-1 text-sm text-muted-foreground">Kenali pelanggan setiamu.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-heading text-2xl font-extrabold">{CUSTOMERS.length}</p>
          <p className="text-sm text-muted-foreground">Total pelanggan</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-heading text-2xl font-extrabold">12,4%</p>
          <p className="text-sm text-muted-foreground">Pelanggan kembali</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-heading text-2xl font-extrabold">4,9</p>
          <p className="text-sm text-muted-foreground">Rating rata-rata</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Pelanggan</th>
                <th className="px-5 py-3">Pesanan</th>
                <th className="px-5 py-3">Total Belanja</th>
                <th className="px-5 py-3">Pesanan Terakhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CUSTOMERS.map((c, i) => (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="cursor-pointer hover:bg-muted/30"
                  onClick={() => setActiveCustomer(c)}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">
                          {c.name.split(" ").map((p) => p[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.city}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">{c.orders} pesanan</td>
                  <td className="px-5 py-3 font-semibold">{formatCurrency(c.spent)}</td>
                  <td className="px-5 py-3 text-muted-foreground">{c.lastOrder}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Messages quick box */}
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <UsersIcon className="h-5 w-5 text-primary" />
          <h2 className="font-heading text-lg font-bold">Pesan Terbaru</h2>
        </div>
        <div className="divide-y divide-border">
          {MESSAGES.map((msg) => (
            <div key={msg.id} className="flex items-center justify-between gap-4 px-6 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-muted text-xs font-bold">{msg.from.slice(0, 1)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    {msg.from}
                    {msg.unread && <Badge variant="default" className="h-2 w-2 rounded-full p-0" />}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{msg.content}</p>
                </div>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{msg.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SellerMessagesPage() {
  const [chats] = useState(MESSAGES);
  const [input, setInput] = useState("");

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    toast.success("Pesan terkirim");
    setInput("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pesan</h1>
        <p className="mt-1 text-sm text-muted-foreground">Balas pertanyaan pembeli dengan cepat.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        {/* Chat list */}
        <div className="rounded-2xl border border-border bg-card shadow-soft">
          <div className="divide-y divide-border">
            {chats.map((chat) => (
              <button key={chat.id} className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/40">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">{chat.from.slice(0, 1)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{chat.from}</p>
                  <p className="truncate text-xs text-muted-foreground">{chat.content}</p>
                </div>
                {chat.unread && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" aria-label="Belum dibaca" />}
              </button>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex h-[28rem] flex-col rounded-2xl border border-border bg-card shadow-soft">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">A</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-bold">Ani Rahmawati</p>
              <p className="text-xs text-muted-foreground">Pembeli · Langganan</p>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
              Halo, apakah kain tenun Tolaki bisa dikirim hari ini? 📦
            </div>
            <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
              Halo Kak Ani! Bisa, kalau dipesan sebelum jam 3 sore akan dikirim hari ini juga ya 😊
            </div>
          </div>
          <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-4">
            <Input
              placeholder="Ketik balasan..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ketik pesan"
            />
            <Button type="submit" variant="gradient" aria-label="Kirim pesan">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
