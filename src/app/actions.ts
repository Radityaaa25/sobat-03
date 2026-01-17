"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function tambahWarga(formData: FormData) {
  const nama = formData.get("nama") as string;
  const nik = formData.get("nik") as string;
  const alamat = formData.get("alamat") as string;

  if (!nama || !nik || !alamat) {
    return;
  }

  const { error } = await supabase.from("warga").insert({
    nama: nama,
    nik: nik,
    alamat: alamat,
  });

  if (error) {
    console.error("Gagal simpan!", error.message);
    return;
  }

  revalidatePath("/");
}
