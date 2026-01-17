"use client";
import Link from "next/link";
import { ArrowRight, FileText, Camera, MapPin, Instagram, Phone } from "lucide-react";
import { motion } from "framer-motion";
import HeroCards from "@/components/HeroCards";

export default function Home() {
  const kegiatanList = [
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=800&auto=format&fit=crop",
  ];

  return (
    <div className="overflow-hidden">
      
      {/* ================= SECTION 1: HERO ================= */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-20">
        
        {/* Background Blobs (Fixed Tailwind v4 Syntax) */}
        {/* w-250 = 1000px (karena 1 unit = 4px) */}
        <div className="absolute top-[-30%] left-[-20%] w-250 h-250 rounded-full bg-blue-500/30 dark:bg-blue-600/20 blur-[120px] mask-[radial-gradient(closest-side,black_40%,transparent_100%)] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-30%] right-[-20%] w-250 h-250 rounded-full bg-purple-500/30 dark:bg-purple-600/20 blur-[120px] mask-[radial-gradient(closest-side,black_40%,transparent_100%)] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Teks Hero */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-bold tracking-wide backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              Sistem Digital RT 03 / RW 05
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-[1.15]">
              Warga Guyub, <br/>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
                Administrasi Mudah.
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Platform digital resmi untuk pelayanan surat pengantar, penyampaian aspirasi, dan dokumentasi kegiatan warga yang transparan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
               <Link href="/layanan/surat" className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2">
                  <FileText size={20} />
                  Ajukan Surat
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
               </Link>
               
               <Link href="#kegiatan" className="bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white px-8 py-3.5 rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-sm">
                  <Camera size={20} />
                  Galeri Kegiatan
               </Link>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             viewport={{ once: true }}
             className="relative z-10 flex justify-center lg:justify-end"
          >
             <div className="w-full max-w-md">
                <HeroCards />
             </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 2: KEGIATAN ================= */}
      <section id="kegiatan" className="py-24 bg-white dark:bg-black relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Galeri Kegiatan Warga 📸</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Dokumentasi kebersamaan dan aktivitas positif warga RT 03.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {kegiatanList.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer ${i === 0 || i === 3 ? 'md:col-span-2 md:row-span-2 h-80 md:h-96' : 'h-80 md:h-46'}`}
                >
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img src={img} alt="Kegiatan" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <p className="text-white font-bold border border-white px-4 py-2 rounded-full">Lihat Detail</p>
                   </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: KONTAK ================= */}
      <section id="kontak" className="py-24 bg-gray-50 dark:bg-gray-900/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2">
              
              <div className="p-8 md:p-12 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Hubungi Kami 👋</h2>
                  <p className="text-gray-500 dark:text-gray-400">Punya pertanyaan atau masukan?</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                     <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                        <MapPin size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">Alamat Sekretariat</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Jl. Cipinang Bali III, RT 03 / RW 05<br/>Jatinegara, Jakarta Timur</p>
                     </div>
                  </div>

                  <div className="flex items-start gap-4">
                     <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl text-green-600 dark:text-green-400">
                        <Phone size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">WhatsApp Ketua RT</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">+62 812-3456-7890 (Bpk. Ketua)</p>
                     </div>
                  </div>

                  <div className="flex items-start gap-4">
                     <div className="p-3 bg-pink-100 dark:bg-pink-900/30 rounded-xl text-pink-600 dark:text-pink-400">
                        <Instagram size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">Social Media</h4>
                        <div className="flex gap-4 mt-1">
                           <a href="#" className="text-gray-500 hover:text-pink-600">@karangtaruna.03</a>
                        </div>
                     </div>
                  </div>
                </div>
              </div>

              <div className="relative h-64 md:h-auto bg-gray-200">
                 <iframe 
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3079932172!2d106.8967!3d-6.2219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3796f603c1f%3A0x6284643890!2sCipinang%20Bali!5e0!3m2!1sid!2sid!4v1700000000000" 
                   width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                   className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                 ></iframe>
              </div>

            </div>
          </div>
          
          <div className="text-center mt-12 text-sm text-gray-400 pb-8">
             © 2024 Sobat RT 03.
          </div>
        </div>
      </section>
    </div>
  );
}