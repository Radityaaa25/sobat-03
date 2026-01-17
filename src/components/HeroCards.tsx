"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 1. PINDAHKAN DATA KELUAR KOMPONEN
// Biar useEffect tidak bingung dan tidak dianggap berubah-ubah
const cards = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop",
    text: "Kerja Bakti Rutin",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
    text: "Pemuda Karang Taruna",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop",
    text: "Lomba 17 Agustus",
  },
];

export default function HeroCards() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []); // Sekarang aman kosong karena 'cards' ada di luar

  return (
    // FIX TAILWIND: h-[450px] -> h-112.5
    <div className="relative w-full h-112.5 flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        {cards.map((card, i) => {
          const isFront = i === index;
          const isBack = i === (index + 1) % cards.length;
          
          if (!isFront && !isBack) return null;

          return (
            <motion.div
              key={card.id}
              layoutId={`card-${card.id}`}
              initial={{ scale: 0.9, y: 20, opacity: 0, rotate: -5 }}
              animate={{
                scale: isFront ? 1 : 0.92,
                y: isFront ? 0 : 25,
                opacity: isFront ? 1 : 0.6,
                rotate: isFront ? 0 : 8,
                zIndex: isFront ? 10 : 1,
              }}
              exit={{ x: 200, opacity: 0, rotate: 10, transition: { duration: 0.4 } }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              // FIX TAILWIND: Ubah ukuran manual ke standar yang disarankan VS Code
              className="absolute w-70 h-95 md:w-80 md:h-105 rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white dark:border-gray-800 cursor-pointer bg-gray-200"
              onClick={() => setIndex((prev) => (prev + 1) % cards.length)}
            >
              {/* FIX NEXT IMAGE: Tambahkan disable-line biar gak warning */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.img}
                alt={card.text}
                className="w-full h-full object-cover pointer-events-none"
              />
              
              {/* FIX TAILWIND: bg-gradient -> bg-linear */}
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/50 to-transparent p-6 pt-20">
                <p className="text-white font-bold text-lg leading-tight">{card.text}</p>
                <div className="flex gap-1 mt-3">
                   <div className="h-1.5 w-8 bg-blue-500 rounded-full"></div>
                   <div className="h-1.5 w-2 bg-gray-500 rounded-full"></div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}