import type { ProcurementCategoryOption } from '../utils/rfq';

export interface ProcurementCategoryItem {
  id: 'it-office' | 'industrial-mro' | 'project-recurring';
  code: string;
  title: string;
  rfqCategory: ProcurementCategoryOption;
  benefitHeadline: string;
  description: string;
  itemsCovered: string[];
  clientOutcome: string;
}

export const PROCUREMENT_CATEGORIES: ProcurementCategoryItem[] = [
  {
    id: 'it-office',
    code: '01',
    title: 'IT Equipment & Office Infrastructure',
    rfqCategory: 'IT Equipment & Office Infrastructure',
    benefitHeadline: 'Menjaga produktivitas tim kerja dan kesiapan infrastruktur kantor tanpa jeda.',
    description:
      'Kami menyediakan perangkat kerja dan infrastruktur perkantoran yang siap pakai sesuai standar spesifikasi divisi IT serta pengadaan perusahaan Anda.',
    itemsCovered: [
      'Laptop enterprise & workstation operasional',
      'Server kantor & perangkat jaringan (networking)',
      'Printer multifunction & perangkat rapat',
      'Peralatan kantor dan perlengkapan ruang kerja',
    ],
    clientOutcome: 'Manfaat: Spesifikasi seragam, proses pengadaan lebih cepat, dan siap langsung digunakan tim.',
  },
  {
    id: 'industrial-mro',
    code: '02',
    title: 'Industrial Supplies & MRO',
    rfqCategory: 'Industrial Supplies & MRO',
    benefitHeadline: 'Menjaga keselamatan kerja serta kelancaran pemeliharaan fasilitas produksi.',
    description:
      'Kebutuhan pemeliharaan rutin (Maintenance, Repair, and Operations) maupun keselamatan lapangan tersedia dalam satu alur pemesanan yang terukur.',
    itemsCovered: [
      'Alat Pelindung Diri (APD / PPE) sesuai standar K3',
      'Tools maintenance & perkakas teknisi lapangan',
      'Spare parts operasional mesin dan fasilitas',
      'Perlengkapan utilities pabrik dan area gudang',
    ],
    clientOutcome: 'Manfaat: Mengurangi risiko terhentinya operasional akibat keterlambatan suku cadang atau alat keselamatan.',
  },
  {
    id: 'project-recurring',
    code: '03',
    title: 'Project Materials & Recurring Operations',
    rfqCategory: 'Project Materials & Recurring Operations',
    benefitHeadline: 'Memastikan jadwal proyek dan pasokan harian perusahaan terpenuhi tepat waktu.',
    description:
      'Mendukung kebutuhan material untuk pengerjaan proyek maupun suplai barang habis pakai yang dibutuhkan secara berkala oleh unit bisnis Anda.',
    itemsCovered: [
      'Komponen listrik dan perlengkapan panel fasilitas',
      'Material pendukung renovasi serta fasilitas gedung',
      'Barang habis pakai operasional harian & berkala',
      'Pengiriman terjadwal sesuai kebutuhan multi-divisi',
    ],
    clientOutcome: 'Manfaat: Pengadaan berulang lebih teratur tanpa perlu membuka proses pencarian vendor baru setiap bulan.',
  },
];

export interface CatalogStepItem {
  id: 'browse' | 'select' | 'export';
  stepNumber: string;
  title: string;
  shortLabel: string;
  description: string;
  practicalOutcome: string;
  sampleItems: string[];
}

export const ECATALOG_STEPS: CatalogStepItem[] = [
  {
    id: 'browse',
    stepNumber: 'Langkah 01',
    title: 'Telusuri Produk Berdasarkan Kategori',
    shortLabel: 'Telusuri Kategori',
    description:
      'Buka katalog interaktif kami dan filter pilihan barang berdasarkan kategori IT Equipment, Industrial Supplies & MRO, atau Project Materials sesuai divisi yang membutuhkan.',
    practicalOutcome: 'Tim pengadaan tidak perlu menunggu daftar harga statis hanya untuk melihat ketersediaan kategori barang.',
    sampleItems: [
      'IT Equipment & Office Infrastructure',
      'Industrial Supplies & MRO',
      'Project Materials & Recurring Operations',
    ],
  },
  {
    id: 'select',
    stepNumber: 'Langkah 02',
    title: 'Pilih Item Sesuai Spesifikasi Kebutuhan',
    shortLabel: 'Pilih Item',
    description:
      'Tinjau spesifikasi ringkas tiap produk dan tandai daftar item yang sesuai dengan kebutuhan proyek atau operasional rutin perusahaan Anda.',
    practicalOutcome: 'Meminimalkan salah spesifikasi antara divisi pengguna (user), tim purchasing, dan vendor.',
    sampleItems: [
      'Laptop Enterprise 14" / 16" Bisnis',
      'Paket APD Lapangan Standar Proyek',
      'Komponen Panel & Material Utilitas Fasilitas',
    ],
  },
  {
    id: 'export',
    stepNumber: 'Langkah 03',
    title: 'Ekspor Brosur PDF Custom Secara Otomatis',
    shortLabel: 'Ekspor PDF Custom',
    description:
      'Unduh rangkuman produk pilihan dalam format brosur PDF siap pakai. Dokumen ini dapat langsung dilampirkan untuk persetujuan manajemen atau dikirimkan kembali sebagai acuan penawaran harga.',
    practicalOutcome: 'Mempercepat proses review internal dan permintaan quotation resmi ke tim PT DomestiQ Hub Indonesia.',
    sampleItems: [
      'Ringkasan item terpilih dalam 1 file PDF rapi',
      'Siap dibagikan ke tim keuangan atau direksi',
      'Menjadi acuan langsung saat Request Quotation',
    ],
  },
];

export interface WhyChooseReason {
  id: string;
  number: string;
  title: string;
  description: string;
  benefitNote: string;
  iconName: 'handshake' | 'message' | 'bookopen' | 'repeat' | 'shield';
  spanClass: string;
}

export const WHY_CHOOSE_REASONS: WhyChooseReason[] = [
  {
    id: 'one-partner',
    number: '01',
    title: 'One Partner untuk Banyak Kategori',
    description:
      'Dari perangkat IT kantor, perlengkapan K3 & MRO, hingga material proyek, seluruh pengadaan dapat dikonsolidasikan melalui satu mitra yang sama.',
    benefitNote: 'Mengurangi jumlah vendor yang harus dikelola tim purchasing',
    iconName: 'handshake',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'easy-coordination',
    number: '02',
    title: 'Koordinasi Singkat & Satu Pintu',
    description:
      'Anda berkomunikasi dengan satu tim yang bertanggung jawab penuh dari tahap penawaran, pengecekan spesifikasi, hingga barang diterima di lokasi.',
    benefitNote: 'Proses follow-up lebih jelas dan hemat waktu tim internal',
    iconName: 'message',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'ecatalog-support',
    number: '03',
    title: 'Dukungan E-Katalog & Brosur PDF Custom',
    description:
      'Akses E-Katalog Interaktif B2B membantu tim Anda menelusuri kategori produk, memilih item relevan, dan mengunduh brosur PDF custom untuk persetujuan internal.',
    benefitNote: 'Mempercepat penyusunan daftar kebutuhan sebelum RFQ resmi',
    iconName: 'bookopen',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'routine-project',
    number: '04',
    title: 'Fleksibel untuk Rutin maupun Proyek',
    description:
      'Siap melayani pengadaan berulang dengan jadwal pasokan teratur maupun pengadaan berbasis proyek dengan kebutuhan item yang beragam.',
    benefitNote: 'Menyesuaikan ritme operasional dan target waktu di lapangan',
    iconName: 'repeat',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'b2b-compliance',
    number: '05',
    title: 'Legalitas Jelas & Administrasi Tertib',
    description:
      'Berbadan hukum resmi dengan dokumen legalitas lengkap, surat jalan, berita acara serah terima, dan kelengkapan administrasi standar korporat.',
    benefitNote: 'Mempermudah proses registrasi vendor dan verifikasi keuangan',
    iconName: 'shield',
    spanClass: 'lg:col-span-4',
  },
];

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Permintaan Penawaran (Request)',
    description:
      'Sampaikan daftar kebutuhan barang, spesifikasi, atau pilihan item dari E-Katalog kepada tim kami melalui WhatsApp maupun email bisnis.',
    deliverable: 'Keluaran: Konfirmasi spesifikasi & cakupan kebutuhan',
  },
  {
    step: '02',
    title: 'Penawaran Harga & Jadwal Pasokan',
    description:
      'Kami menyusun penawaran harga yang jelas beserta informasi ketersediaan barang dan estimasi waktu pengiriman ke lokasi Anda.',
    deliverable: 'Keluaran: Dokumen quotation resmi & estimasi pengiriman',
  },
  {
    step: '03',
    title: 'Persiapan Barang & Pemeriksaan Mutu',
    description:
      'Setelah Purchase Order diterbitkan, kami menyiapkan barang sesuai spesifikasi yang disepakati dan memeriksa kondisi fisik sebelum pengiriman.',
    deliverable: 'Keluaran: Kesiapan barang terverifikasi sesuai PO',
  },
  {
    step: '04',
    title: 'Pengiriman & Penyerahan Dokumen',
    description:
      'Barang dikirim tepat waktu ke alamat kantor, gudang, atau proyek Anda disertai surat jalan, berita acara serah terima, dan dokumen tagihan lengkap.',
    deliverable: 'Keluaran: Barang diterima + BAST & dokumen penagihan resmi',
  },
];

export const LEGALITY_RECORDS = [
  { label: 'Nama Perusahaan', value: 'PT DomestiQ Hub Indonesia', copyable: false },
  { label: 'Website Resmi', value: 'www.domestiqhub.com', copyable: false },
  { label: 'Bentuk Badan Usaha', value: 'Perseroan Perorangan', copyable: false },
  { label: 'SK Kemenkumham RI', value: 'AHU-A125536.AH.01.30.Tahun 2026', copyable: true },
  { label: 'Tanggal Pendirian', value: '25 September 2026', copyable: false },
  { label: 'Nomor Pokok Wajib Pajak (NPWP)', value: '1000 0000 1134 7794', copyable: true },
  {
    label: 'Alamat Terdaftar',
    value:
      'Perumahan The Magnolia Grande Blok B03 No.20 RT.001/008, Desa Karang Rahayu, Kec. Karang Bahagia, Kab. Bekasi, Jawa Barat 17535',
    copyable: false,
  },
] as const;
