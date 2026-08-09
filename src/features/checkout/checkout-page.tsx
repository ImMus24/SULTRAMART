"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store";
import { MOCK_ALL } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/format";

const COURIERS = [
  { id: "jne", name: "JNE Reguler", eta: "2-4 hari", cost: 15000 },
  { id: "sicepat", name: "SiCepat BEST", eta: "1-3 hari", cost: 20000 },
  { id: "jnt", name: "J&T Express", eta: "2-5 hari", cost: 13000 },
  { id: "gosend", name: "Sama Hari", eta: "Hari ini", cost: 35000 },
];

const STEPS = [
  { id: "alamat", label: "Alamat", icon: MapPin },
  { id: "kurir", label: "Kurir", icon: Truck },
  { id: "bayar", label: "Pembayaran", icon: CreditCard },
  { id: "selesai", label: "Selesai", icon: ShoppingBag },
];

export function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [step, setStep] = useState(0);
  const [courier, setCourier] = useState(COURIERS[0]);
  const [payment, setPayment] = useState<string>("qris");
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    name: "Andi Saputra",
    phone: "0813-2345-6789",
    detail: "Jl. La Ode Hadi No. 24",
    city: "Kendari",
    postalCode: "93111",
  });

  const rows = items
    .map((item) => {
      const product = MOCK_ALL.products.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const subtotal = rows.reduce((sum, { item, product }) => sum + product.price * item.qty, 0);
  const total = subtotal + courier.cost;
  const paymentMethod = MOCK_ALL.payments.find((p) => p.id === payment);

  async function placeOrder() {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1600));
    setProcessing(false);
    clearCart();
    setStep(3);
    toast.success("Pesanan berhasil dibuat! 🎉");
  }

  if (items.length === 0) {
    return (
      <div className="container-x flex flex-col items-center gap-4 py-20 text-center">
        <ShoppingBag className="h-12 w-12 text-muted-foreground" aria-hidden />
        <h1 className="font-heading text-2xl font-extrabold">Keranjang kosong</h1>
        <p className="text-muted-foreground">Tambahkan produk dulu sebelum checkout.</p>
        <Button asChild>
          <Link href="/produk">Mulai Belanja</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      {/* Stepper */}
      <ol className="mb-10 flex items-center justify-center gap-2 sm:gap-4" aria-label="Langkah checkout">
        {STEPS.map((s, i) => (
          <li key={s.id} className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => i < step && setStep(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                i === step
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : i < step
                    ? "bg-accent/15 text-accent"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              <s.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < STEPS.length - 1 && <span className="h-px w-6 bg-border sm:w-10" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="alamat" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-5 flex items-center gap-2 font-heading text-lg font-bold">
                  <MapPin className="h-5 w-5 text-primary" /> Alamat Pengiriman
                </h2>
                <form onSubmit={(e) => { e.preventDefault(); setStep(1); }} className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nama Penerima" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} />
                  <Field label="No. HP" value={form.phone} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} />
                  <div className="sm:col-span-2">
                    <Field label="Detail Alamat" value={form.detail} onChange={(v) => setForm((f) => ({ ...f, detail: v }))} />
                  </div>
                  <Field label="Kota" value={form.city} onChange={(v) => setForm((f) => ({ ...f, city: v }))} />
                  <Field label="Kode Pos" value={form.postalCode} onChange={(v) => setForm((f) => ({ ...f, postalCode: v }))} />
                  <div className="sm:col-span-2">
                    <Button type="submit" size="lg" className="w-full">
                      Lanjut ke Kurir <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="kurir" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-5 flex items-center gap-2 font-heading text-lg font-bold">
                  <Truck className="h-5 w-5 text-primary" /> Pilih Kurir
                </h2>
                <div className="space-y-3">
                  {COURIERS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCourier(c)}
                      aria-pressed={courier.id === c.id}
                      className={`flex w-full items-center justify-between rounded-xl border-2 p-4 transition-all ${
                        courier.id === c.id ? "border-primary bg-primary/5 shadow-glow" : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${courier.id === c.id ? "border-primary" : "border-border"}`}>
                          {courier.id === c.id && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                        </span>
                        <div className="text-left">
                          <p className="font-bold">{c.name}</p>
                          <p className="text-xs text-muted-foreground">Estimasi {c.eta}</p>
                        </div>
                      </div>
                      <p className="font-bold text-primary">{c.cost === 0 ? "Gratis" : formatCurrency(c.cost)}</p>
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="outline" onClick={() => setStep(0)}>
                    <ArrowLeft className="h-4 w-4" /> Kembali
                  </Button>
                  <Button className="flex-1" onClick={() => setStep(2)}>
                    Lanjut ke Pembayaran <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="bayar" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-5 flex items-center gap-2 font-heading text-lg font-bold">
                  <CreditCard className="h-5 w-5 text-primary" /> Metode Pembayaran
                </h2>
                <div className="space-y-3">
                  {MOCK_ALL.payments.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPayment(p.id)}
                      aria-pressed={payment === p.id}
                      className={`flex w-full items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                        payment === p.id ? "border-primary bg-primary/5 shadow-glow" : "border-border hover:border-primary/30"
                      }`}
                    >
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${payment === p.id ? "border-primary" : "border-border"}`}>
                        {payment === p.id && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                      </span>
                      <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-muted/60 font-heading text-xs font-extrabold text-foreground">
                        {p.name.slice(0, 8).toUpperCase()}
                      </span>
                      <div className="text-left">
                        <p className="font-bold">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.label}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-accent" />
                  <p className="text-muted-foreground">
                    Pembayaran diproses dengan aman melalui <strong className="text-foreground">{paymentMethod?.name}</strong>.
                  </p>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    <ArrowLeft className="h-4 w-4" /> Kembali
                  </Button>
                  <Button variant="gradient" className="flex-1" onClick={placeOrder} disabled={processing}>
                    {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                    {processing ? "Memproses..." : `Bayar ${formatCurrency(total)}`}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="selesai" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-10 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-4xl" aria-hidden>🎉</span>
                <h2 className="font-heading text-2xl font-extrabold">Pesanan Berhasil!</h2>
                <p className="max-w-md text-sm text-muted-foreground">
                  Terima kasih telah mendukung UMKM Sulawesi Tenggara. Pesananmu sedang diproses oleh penjual.
                </p>
                <div className="mt-2 flex gap-3">
                  <Button asChild>
                    <Link href="/pesanan">Lacak Pesanan</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/produk">Lanjut Belanja</Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h2 className="mb-4 font-heading text-sm font-bold">Ringkasan Pesanan</h2>
            <ul className="space-y-3">
              {rows.map(({ item, product }) => (
                <li key={item.productId} className="flex items-center gap-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-xs font-bold text-primary">
                    {product.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{product.name}</p>
                    <p className="text-xs text-muted-foreground">x{item.qty}</p>
                  </div>
                  <p className="text-sm font-bold">{formatCurrency(product.price * item.qty)}</p>
                </li>
              ))}
            </ul>
            <Separator className="my-4" />
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-semibold">{formatCurrency(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Ongkir ({courier.name})</dt>
                <dd className="font-semibold">{formatCurrency(courier.cost)}</dd>
              </div>
            </dl>
            <div className="my-4 border-t border-dashed border-border" />
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="font-heading text-xl text-primary">{formatCurrency(total)}</span>
            </div>
            <Badge variant="soft-primary" className="mt-3 w-full justify-center">
              <Lock className="h-3 w-3" /> Transaksi dienkripsi & aman
            </Badge>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
