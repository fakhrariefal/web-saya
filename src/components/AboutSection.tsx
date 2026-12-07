export default function AboutSection() {
  return (
    <section id="tentang-kami" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#155799]">
              Tentang PT DomestiQ Hub Indonesia
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              Satu Mitra Pengadaan untuk Menjaga Kelancaran Operasional Perusahaan Anda
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Di banyak perusahaan menengah hingga besar, proses pengadaan barang sering kali
              memakan waktu karena harus berhadapan dengan terlalu banyak pemasok terpisah untuk
              tiap jenis kebutuhan. Perangkat IT ditangani satu vendor, perlengkapan keselamatan
              kerja oleh vendor lain, sementara kebutuhan material fasilitas harus dicari ulang
              setiap ada proyek baru.
            </p>
            <p className="text-base leading-relaxed text-slate-600 sm:text-[17px]">
              <strong className="font-semibold text-[#0B2C4D]">PT DomestiQ Hub Indonesia</strong>{' '}
              hadir sebagai <em>One Partner</em> untuk <em>multi-category procurement</em>. Kami
              membantu tim purchasing dan operasional Anda menyederhanakan proses pemenuhan barang
               lintas kategori melalui satu jalur koordinasi yang jelas, legalitas perusahaan yang
              resmi, serta dukungan katalog produk yang praktis untuk ditinjau bersama manajemen.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                  Fokus Pengadaan Rutin
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Mendukung pasokan barang operasional berulang dengan jadwal pengiriman yang
                  konsisten agar stok kebutuhan divisi selalu terjaga.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                  Kesiapan Kebutuhan Proyek
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Menyiapkan pengadaan barang lintas kategori sesuai spesifikasi proyek dengan
                  dokumen serah terima yang tertib.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
