"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { CheckCircle, XCircle, Loader2, Download } from "lucide-react"; // FileText & Upload dihapus krn tidak dipakai
import { useRouter } from "next/navigation";

// Definisi Tipe Data biar TypeScript senang
interface SuratData {
  id: string;
  nama_pemohon: string;
  nik: string;
  status: string;
  jenis_surat: string;
  keperluan: string;
  no_wa: string;
  created_at: string;
  file_pdf_url: string | null;
}

export default function AdminSuratCard({ data }: { data: SuratData }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  async function handleProcess(statusBaru: string) {
    setLoading(true);

    let fileUrl = data.file_pdf_url;

    if (statusBaru === "SELESAI" && file) {
      const fileName = `${data.nik}_${Date.now()}.pdf`;
      
      // Variable uploadData dihapus karena tidak dipakai
      const { error: uploadError } = await supabase.storage
        .from("berkas-rw")
        .upload(`surat/${fileName}`, file);

      if (uploadError) {
        alert("Gagal upload file: " + uploadError.message);
        setLoading(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("berkas-rw")
        .getPublicUrl(`surat/${fileName}`);
        
      fileUrl = urlData.publicUrl;
    }

    const { error } = await supabase
      .from("surat")
      .update({ 
        status: statusBaru, 
        file_pdf_url: fileUrl 
      })
      .eq("id", data.id);

    if (error) {
      alert("Gagal update database");
    } else {
      router.refresh();
    }
    setLoading(false);
  }

  const statusColor = 
    data.status === "SELESAI" ? "bg-green-100 text-green-700 border-green-200" :
    data.status === "DITOLAK" ? "bg-red-100 text-red-700 border-red-200" :
    "bg-yellow-100 text-yellow-700 border-yellow-200";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 mb-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">{data.nama_pemohon}</h3>
          <p className="text-xs text-gray-500">NIK: {data.nik}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusColor}`}>
          {data.status}
        </span>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl mb-4 text-sm text-gray-600 dark:text-gray-300 space-y-1">
        <p><span className="font-semibold">Jenis:</span> {data.jenis_surat}</p>
        <p><span className="font-semibold">Keperluan:</span> {data.keperluan}</p>
        <p><span className="font-semibold">WA:</span> {data.no_wa}</p>
        <p className="text-xs text-gray-400 mt-2">Dibuat: {new Date(data.created_at).toLocaleDateString("id-ID")}</p>
      </div>

      {data.status === "DIPROSES" && (
        <div className="space-y-3">
          <div className="border border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-900">
            <p className="text-xs text-gray-500 mb-2 font-medium">Upload Surat yg sudah TTD (PDF):</p>
            <input 
              type="file" 
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => handleProcess("SELESAI")}
              disabled={loading || !file} 
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={16}/> : <CheckCircle size={16}/>}
              Setujui
            </button>
            
            <button 
              onClick={() => handleProcess("DITOLAK")}
              disabled={loading}
              className="px-4 bg-red-100 hover:bg-red-200 text-red-600 border border-red-200 rounded-lg text-sm font-bold transition flex items-center justify-center"
            >
              <XCircle size={18}/>
            </button>
          </div>
        </div>
      )}

      {data.status === "SELESAI" && data.file_pdf_url && (
        <a 
          href={data.file_pdf_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-800 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-100 transition"
        >
          <Download size={16}/> Lihat Surat PDF
        </a>
      )}
    </div>
  );
}