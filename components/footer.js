import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react"; // Import Mail sudah dihapus
import pool from "@/lib/db"; // Tambahkan koneksi database

export default async function Footer() {
  // Variabel penampung nomor WA (dengan nilai bawaan jika database kosong)
  let waNumber = "6283899737128"; 
  let displayNumber = "+62 838-9973-7128"; // Bentuk tampilan rapi

  try {
    const [rows] = await pool.query("SELECT wa_link FROM hero_section LIMIT 1");
    
    if (rows.length > 0 && rows[0].wa_link) {
      let rawWa = rows[0].wa_link;
      
      // Bersihkan semua karakter selain angka
      let cleanNumber = rawWa.replace(/\D/g, ""); 
      
      // Jika awalan 0, ubah ke 62
      if (cleanNumber.startsWith("0")) {
        cleanNumber = "62" + cleanNumber.substring(1);
      }
      
      if (cleanNumber) {
        waNumber = cleanNumber;
        // Tampilan di layar dikasih tanda '+' biar keren
        displayNumber = "+" + cleanNumber; 
      }
    }
  } catch (error) {
    console.error("Gagal mengambil data WA untuk Footer:", error);
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid gap-12 md:grid-cols-2">
          
          {/* Company */}
          <div>
            <Link href="/" className="inline-block mb-2">
              <Image
                src="/images/logo1rev.png" 
                alt="SWK Solution Work"
                width={180}
                height={55}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="mt-5 max-w-md leading-7 text-gray-300">
              SWK Solution Work menyediakan layanan fabrikasi logam,
              pengelasan, stainless steel, dan berbagai kebutuhan konstruksi
              dengan mengutamakan kualitas pengerjaan serta kepuasan pelanggan.
            </p>
          </div>

          {/* Contact */}
          <div className="md:justify-self-end">
            <h3 className="mb-6 text-xl font-semibold">Kontak</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin
                  size={20}
                  className="mt-1 flex-shrink-0 text-yellow-500"
                />
                <p className="text-gray-300">
                  Alamat SWK Solution Work
                  <br />
                  Cikarang, Bekasi, Jawa Barat
                </p>
              </div>

              {/* Bagian WhatsApp yang sudah Dinamis */}
              <div className="flex items-center gap-4">
                <Phone
                  size={20}
                  className="flex-shrink-0 text-yellow-500"
                />
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  {displayNumber}
                </a>
              </div>
              
              {/* Bagian Email sudah resmi dihapus sesuai permintaan */}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} SWK Solution Work. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}