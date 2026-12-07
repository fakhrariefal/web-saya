import { useState } from 'react';
import { CheckCircle2, ExternalLink, FileDown, Layers, MousePointerClick } from 'lucide-react';
import { ECATALOG_STEPS } from '../data/companyData';
import { ECATALOG_URL } from '../utils/rfq';

export default function CatalogSection() {
  const [activeStepId, setActiveStepId] = useState<'browse' | 'select' | 'export'>('browse');

  const activeStep =
    ECATALOG_STEPS.find((step) => step.id === activeStepId) ?? ECATALOG_STEPS[0];

  return (
    <section id="e-katalog" className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Side: Practical Value & Direct CTA */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#155799]">
              Alat Bantu Pemilihan Produk
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              E-Katalog Interaktif B2B untuk Menyusun Kebutuhan Lebih Cepat
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Agar tim pengadaan maupun divisi teknis Anda tidak membuang waktu menanyakan daftar
              produk satu per satu, kami menyediakan E-Katalog Interaktif B2B sebagai sarana bantu
              pemilihan produk yang ringkas dan praktis.
            </p>

            <div className="mt-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="flex items-start gap-3.5 py-4">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Telusuri Produk Berdasarkan Kategori
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Temukan perangkat IT kantor, perlengkapan MRO &amp; K3, hingga material proyek
                    dalam pengelompokan yang rapi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MousePointerClick
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Pilih Item Sesuai Kebutuhan Perusahaan
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Tandai produk dan spesifikasi yang dibutuhkan oleh unit kerja Anda sebelum
                    mengajukan permintaan penawaran.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <FileDown className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Ekspor Brosur PDF Custom Otomatis
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Hasilkan dokumen brosur PDF berisi item pilihan Anda untuk memudahkan diskusi
                    internal, persetujuan anggaran, atau lampiran RFQ.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ECATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-3 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
              >
                <span>Akses E-Katalog Interaktif</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#kontak"
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-3 font-display text-sm font-semibold text-[#0B2C4D] transition-colors hover:border-[#0B2C4D] hover:bg-[#F3F6FA]"
              >
                Kirim Daftar ke Tim Kami
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Step Guide Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F3F6FA]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B2C4D] px-6 py-4 text-white">
                <div>
                  <p className="font-display text-sm font-bold">
                    Cara Memanfaatkan E-Katalog B2B
                  </p>
                  <p className="text-xs text-slate-300">
                    Pilih langkah di bawah untuk melihat ringkasan alurnya
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#E5B23A] tabular-nums">
                  3 Langkah
                </span>
              </div>

              <div className="border-b border-slate-200 bg-white p-2">
                <div
                  role="tablist"
                  aria-label="Langkah Penggunaan E-Katalog"
                  className="grid grid-cols-3 gap-1.5"
                >
                  {ECATALOG_STEPS.map((step) => {
                    const isActive = step.id === activeStep.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStepId(step.id)}
                        className={`min-h-[40px] cursor-pointer rounded-md px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#0B2C4D] text-white'
                            : 'text-slate-600 hover:bg-[#F3F6FA] hover:text-[#0B2C4D]'
                        }`}
                      >
                        {step.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold text-[#155799]">
                  {activeStep.stepNumber}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B2C4D] sm:text-xl">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeStep.description}
                </p>

                <div className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {activeStep.sampleItems.map((item) => (
                    <div key={item} className="flex items-center gap-3 px-4 py-3 text-sm text-[#0B2C4D]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#155799]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-[#0B2C4D]">
                    Nilai praktis:{' '}
                    <span className="font-normal text-slate-600">
                      {activeStep.practicalOutcome}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
