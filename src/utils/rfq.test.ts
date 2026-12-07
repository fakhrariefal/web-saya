import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppRfqUrl,
  formatRfqReferenceId,
  isValidBusinessContact,
  validateRfqInput,
} from './rfq';

test('isValidBusinessContact accepts valid emails and Indonesian phone numbers', () => {
  assert.equal(isValidBusinessContact('procurement@manufaktur.co.id'), true);
  assert.equal(isValidBusinessContact('+62 857-0637-5004'), true);
  assert.equal(isValidBusinessContact('081234567890'), true);
  assert.equal(isValidBusinessContact('12345'), false);
  assert.equal(isValidBusinessContact('budi@'), false);
  assert.equal(isValidBusinessContact(''), false);
});

test('validateRfqInput catches missing or invalid fields without fallback bypass', () => {
  const invalid = validateRfqInput({
    picAndCompany: 'Ab',
    contact: 'kontak-salah',
    category: 'IT Equipment & Office Infrastructure',
    summary: 'Butuh',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.picAndCompany);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.summary);

  const valid = validateRfqInput({
    picAndCompany: 'Rina Kusuma — PT Nusantara Logistik',
    contact: 'rina@nusantaralogistik.co.id',
    category: 'Industrial Supplies & MRO',
    summary: 'Pengadaan 150 set helm safety, rompi reflektif, dan perkakas pemeliharaan gudang.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppRfqUrl encodes official number and structured procurement RFQ payload', () => {
  const url = buildWhatsAppRfqUrl({
    picAndCompany: 'Andi Wijaya — PT Baja Mandiri',
    contact: '081299887766',
    category: 'Project Materials & Recurring Operations',
    summary: 'Pasokan panel kelistrikan dan perlengkapan fasilitas pabrik untuk kontrak kuartal ini.',
  });

  assert.ok(url.startsWith('https://wa.me/6285706375004?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Andi Wijaya — PT Baja Mandiri/);
  assert.match(decoded, /Project Materials & Recurring Operations/);
  assert.match(decoded, /Pasokan panel kelistrikan/);
});

test('formatRfqReferenceId formats deterministic DQH reference string', () => {
  const ref = formatRfqReferenceId(new Date(2026, 8, 25, 14, 30));
  assert.equal(ref, 'DQH-RFQ-20260925-1430');
});
