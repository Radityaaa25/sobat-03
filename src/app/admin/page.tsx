import { supabase } from "@/lib/supabase";
import AdminSuratCard from "@/components/AdminSurat";
import { LayoutDashboard } from "lucide-react";

// Supaya data selalu fresh (tidak dicache)
export const dynamic = "force-dynamic"; 

export default async function AdminPage() {
  // Ambil data surat, urutkan dari yang terbaru
  const { data: listSurat } = await supabase
    .from("surat")
    .select("*")
    .order("created_at", { ascending: false });

  // Pisahkan status (Opsional, biar rapi kalau mau dipisah tabnya nanti)
  // Saat ini kita gabung saja jadi satu list scroll ke bawah
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black p-4 pt-24 pb-20">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Dashboard */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/30">
            <LayoutDashboard className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard RT</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Kelola pengajuan warga</p>
          </div>
        </div>

        {/* Statistik Singkat */}
        <div className="grid grid-cols-3 gap-3 mb-8">
           <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm text-center border border-gray-100 dark:border-gray-700">
              <p className="text-2xl font-bold text-blue-600">{listSurat?.length || 0}</p>
              <p className="text-[10px] uppercase font-bold text-gray-400 mt-1">Total</p>
           </div>
           <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm text-center border border-gray-100 dark:border-gray-700">
              <p className="text-2xl font-bold text-yellow-500">
                {listSurat?.filter(s => s.status === 'DIPROSES').length || 0}
              </p>
              <p className="text-[10px] uppercase font-bold text-gray-400 mt-1">Pending</p>
           </div>
           <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm text-center border border-gray-100 dark:border-gray-700">
              <p className="text-2xl font-bold text-green-500">
                {listSurat?.filter(s => s.status === 'SELESAI').length || 0}
              </p>
              <p className="text-[10px] uppercase font-bold text-gray-400 mt-1">Selesai</p>
           </div>
        </div>

        {/* List Surat */}
        <div>
           <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Pengajuan Terbaru</h2>
           
           {listSurat && listSurat.length > 0 ? (
             listSurat.map((surat) => (
               <AdminSuratCard key={surat.id} data={surat} />
             ))
           ) : (
             <div className="text-center py-20 opacity-50">
               <p>Belum ada pengajuan surat.</p>
             </div>
           )}
        </div>

      </div>
    </div>
  );
}