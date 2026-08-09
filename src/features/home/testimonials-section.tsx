"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, A11y } from "swiper/modules";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { RatingStars } from "@/components/shared/rating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const TESTIMONIALS = [
  {
    name: "Rina Wulandari",
    role: "Pembeli dari Jakarta",
    rating: 5,
    content:
      "Kain tenun Tolaki yang saya beli kualitasnya luar biasa! Bahan halus dan motifnya cantik. SultraMart benar-benar memperkenalkan budaya kita dengan bangga.",
    initial: "RW",
  },
  {
    name: "Pak Hasanudin",
    role: "UMKM Kopi Buton",
    rating: 5,
    content:
      "Sejak bergabung di SultraMart, penjualan kopi saya naik 3x lipat. Timnya membantu sekali proses verifikasi dan foto produk.",
    initial: "H",
  },
  {
    name: "Dewi Anggraini",
    role: "Pembeli dari Bandung",
    rating: 4.5,
    content:
      "Belanja rumput laut Wakatobi di sini, kualitas premium dan pengiriman cepat. Harga juga lebih bersaing. Recommended!",
    initial: "DA",
  },
  {
    name: "Ibu Sitti",
    role: "UMKM Tenun Bau-Bau",
    rating: 5,
    content:
      "Terima kasih SultraMart! Produk tenun kami kini dikenal sampai luar Sulawesi. Pembayaran dan penarikan dana juga cepat.",
    initial: "S",
  },
  {
    name: "Andi Pratama",
    role: "Pembeli dari Surabaya",
    rating: 5,
    content:
      "Oleh-oleh Sultra komplit di satu tempat: kacang berendel, madu Muna, keripik singkong. Semua dikemas rapi dan tiba dalam kondisi baik.",
    initial: "AP",
  },
];

export function TestimonialsSection() {
  return (
    <section className="container-x py-16" aria-label="Testimoni pelanggan">
      <SectionHeading
        eyebrow="Testimoni"
        title="Kata Mereka Tentang SultraMart"
        description="Ribuan pembeli dan UMKM telah merasakan manfaat belanja bersama SultraMart."
      />

      <div className="relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination, A11y]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          a11y={{ prevSlideMessage: "Sebelumnya", nextSlideMessage: "Berikutnya" }}
          className="!overflow-visible !pb-12"
        >
          {TESTIMONIALS.map((t, i) => (
            <SwiperSlide key={t.name} className="!h-auto">
              <motion.figure
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/10" aria-hidden />
                <RatingStars rating={t.rating} showValue={false} />
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/85">
                  “{t.content}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">{t.initial}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
