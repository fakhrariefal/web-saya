export type ProcurementCategoryOption =
  | 'IT Equipment & Office Infrastructure'
  | 'Industrial Supplies & MRO'
  | 'Project Materials & Recurring Operations'
  | 'Pengadaan Multi-Kategori (Gabungan)';

export interface RfqFormInput {
  picAndCompany: string;
  contact: string;
  category: ProcurementCategoryOption;
  summary: string;
}

export interface RfqValidationErrors {
  picAndCompany?: string;
  contact?: string;
  summary?: string;
}

export const WHATSAPP_NUMBER = '6285706375004';
export const WHATSAPP_DISPLAY = '+62 857-0637-5004';
export const CORPORATE_EMAIL = 'marketing@domestiqhub.com';
export const CORPORATE_WEBSITE = 'www.domestiqhub.com';
export const ECATALOG_URL =
  'https://gen-lang-client-0621052252.web.app/?catalog=1&c=3843cdd5-98a3-49e8-9d1d-738447212794';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidBusinessContact(rawContact: string): boolean {
  const trimmed = rawContact.trim();
  if (!trimmed) return false;
  if (EMAIL_PATTERN.test(trimmed)) return true;

  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
  if (!/^\d+$/.test(digitsOnly)) return false;

  // Nomor seluler/kantor Indonesia maupun internasional: 9 hingga 15 digit
  return digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

export function validateRfqInput(input: RfqFormInput): {
  isValid: boolean;
  errors: RfqValidationErrors;
} {
  const errors: RfqValidationErrors = {};

  if (input.picAndCompany.trim().length < 3) {
    errors.picAndCompany = 'Mohon isi nama PIC dan nama perusahaan Anda (minimal 3 karakter).';
  }

  if (!isValidBusinessContact(input.contact)) {
    errors.contact = 'Masukkan nomor WhatsApp aktif atau alamat email bisnis yang valid.';
  }

  if (input.summary.trim().length < 10) {
    errors.summary =
      'Tuliskan ringkasan kebutuhan barang, spesifikasi, atau jumlah unit (minimal 10 karakter).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppRfqUrl(input: RfqFormInput): string {
  const messageLines = [
    'Halo Tim PT DomestiQ Hub Indonesia,',
    '',
    'Kami ingin mengajukan permintaan penawaran harga (RFQ) melalui www.domestiqhub.com:',
    `- Nama PIC & Perusahaan: ${input.picAndCompany.trim()}`,
    `- Kontak Bisnis (WA/Email): ${input.contact.trim()}`,
    `- Kategori Pengadaan: ${input.category}`,
    `- Ringkasan Kebutuhan: ${input.summary.trim()}`,
    '',
    'Mohon informasikan ketersediaan barang, estimasi pengiriman, dan penawaran resmi dari tim Anda. Terima kasih.',
  ];

  const encodedText = encodeURIComponent(messageLines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}

export function formatRfqReferenceId(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const suffix =
    String(date.getHours()).padStart(2, '0') + String(date.getMinutes()).padStart(2, '0');
  return `DQH-RFQ-${year}${month}${day}-${suffix}`;
}
