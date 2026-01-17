"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { FileText, Send, Loader2, User, Phone, FileQuestion } from "lucide-react";
import { motion } from "framer-motion";

export default function PengajuanSurat() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const nama = formData.get("nama") as string;
    const nik = formData.get("nik") as string;
    const wa = formData.get("wa") as string; // No WA Pemohon
    const jenis = formData.get("jenis") as string;
    const keperluan = formData.get("keperluan") as string;

    // 1. SIMPAN KE DATABASE SUPABASE
    const { error } = await supabase.from("surat").insert({
      nama_pemohon: nama,
      nik: nik,
      no_wa: wa,
      jenis_surat: jenis,
      keperluan: keperluan,
      status: "DIPROSES"
    });

    if (error) {
      alert("Gagal menyimpan data: " + error.message);
      setLoading(false);
      return;
    }

    // 2. LOGIKA WHATSAPP OTOMATIS
    // Ganti nomor ini dengan nomor WA Ayah kamu/Pak RT (Pakai format 62)
    const nomorPakRT = "628123456789"; 
    
    const pesan = `
*Assalamualaikum Pak RT,* 🙏
Saya ingin mengajukan surat pengantar.

📋 *Data Pemohon:*
Nama: ${nama}
NIK: ${nik}
Jenis Surat: ${jenis}
Keperluan: ${keperluan}

Mohon bantuannya untuk diproses. Terima kasih.
    `.trim();

    // Encode pesan biar bisa jadi URL
    const linkWA = `https://wa.me/${nomorPakRT}?text=${encodeURIComponent(pesan)}`;

    // 3. AKSI FINAL
    // Buka WA di tab baru
    window.open(linkWA, "_blank");
    
    // Redirect user ke halaman sukses (atau balik ke home)
    alert("Pengajuan berhasil! Silakan lanjut konfirmasi di WhatsApp.");
    router.push("/"); 
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-10">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden"
      >
        {/* Header Biru */}
        <div className="bg-blue-600 p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-4">
             <FileText className="text-white w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Formulir Pengajuan Surat</h2>
          <p className="text-blue-100 text-sm mt-2">Isi data dengan benar, lalu konfirmasi ke Pak RT via WA.</p>
        </div>

        {/* Form Input */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Nama */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <User size={16} /> Nama Lengkap
              </label>
              <input 
                name="nama" 
                type="text" 
                required 
                placeholder="Sesuai KTP"
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            {/* Grid NIK & WA */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">NIK</label>
                <input 
                  name="nik" 
                  type="number" 
                  required 
                  placeholder="16 Digit NIK"
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Phone size={16} /> No WA Anda
                </label>
                <input 
                  name="wa" 
                  type="number" 
                  required 
                  placeholder="08xx..."
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Jenis Surat */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <FileQuestion size={16} /> Jenis Surat
              </label>
              <div className="relative">
                <select 
                  name="jenis" 
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                >
                  <option>Surat Pengantar KTP</option>
                  <option>Surat Keterangan Domisili</option>
                  <option>Surat Keterangan Usaha (SKU)</option>
                  <option>Surat Keterangan Tidak Mampu (SKTM)</option>
                  <option>Surat Pengantar Nikah (N1-N4)</option>
                  <option>Lainnya</option>
                </select>
                {/* Panah custom biar rapi */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  ▼
                </div>
              </div>
            </div>

            {/* Keperluan */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Detail Keperluan</label>
              <textarea 
                name="keperluan" 
                required 
                rows={3}
                placeholder="Contoh: Untuk persyaratan melamar kerja di PT..."
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              ></textarea>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" /> Sedang Memproses...
                </>
              ) : (
                <>
                  <Send size={18} /> Ajukan & Kirim ke WA
                </>
              )}
            </button>

          </form>
        </div>
      </motion.div>
    </div>
  );
}