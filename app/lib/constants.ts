/**
 * constants.ts
 * Konstanta global. Ganti nilai di sini sebelum launch — tidak ada tempat lain.
 */

export const WA_NUMBER = "6287890205695"; // +62 878 9020 5695 — WhatsApp Business Bersua
export const SITE_URL = "https://bersua.space";

/** Satu label untuk semua tombol konsultasi (PRD G4) — hero, navbar, harga, penutup. */
export const CTA_LABEL = "Diskusikan Kebutuhan Anda";

/** Headline hero — juga dipakai untuk judul preview (OG/Twitter) agar selalu sama. */
export const HERO_HEADLINE =
  "Buka peluang baru untuk bisnis Anda.";

export const CONTACT_EMAIL = "hello@bersua.space";
/** Versi pendek untuk navbar di HP. */
export const CTA_LABEL_SHORT = "Diskusikan";

/**
 * Pesan pre-filled WhatsApp — dipakai SEMUA CTA di halaman, supaya chat yang
 * masuk selalu berformat sama dan mudah ditindaklanjuti.
 * Catatan format: WhatsApp menebalkan teks dengan SATU tanda bintang (*teks*).
 */
export const WA_DEFAULT =
  "Halo Bersua, saya ingin *konsultasi gratis* untuk website bisnis saya.\n\nNama bisnis: *[ ]*\nBidang usaha: *[ ]*";

/** Pesan dari kartu harga — menyebut paket yang dipilih agar percakapan langsung terarah. */
export const waPackage = (paket: string) =>
  `Halo Bersua, saya ingin *konsultasi gratis* tentang paket *${paket}*.\n\nNama bisnis: *[ ]*\nBidang usaha: *[ ]*`;

/** Pilihan paket di form leads (LeadForm). `name` harus sama dengan `paket` di Harga.tsx.
 *  `promo` = harga singkat saat voucher aktif (harga normal dicoret). */
export const PACKAGE_OPTIONS: { name: string; price: string; promo?: string }[] = [
  { name: "Starter", price: "Rp1,2 jt", promo: "Rp890 rb" },
  { name: "Business Website", price: "Rp2 jt", promo: "Rp1,75 jt" },
  { name: "Custom", price: "Mulai Rp2,7 jt" },
  { name: "Belum yakin", price: "Bantu pilihkan" },
];

/** Label & pesan untuk paket berharga tetap — pengunjung sudah memilih, bukan bertanya. */
export const CTA_CHOOSE = "Pilih Paket";
export const waChoosePackage = (paket: string) =>
  `Halo Bersua, saya ingin *memilih paket ${paket}*.\n\nNama bisnis: *[ ]*\nBidang usaha: *[ ]*`;

/**
 * Voucher akhir tahun (REQ-C6.13: wajib menyebut alasan dan tanggal berakhir).
 * Harga coret baru tampil setelah pengunjung mengaktifkan voucher di bagian Harga.
 * Setelah tanggal lewat: perbarui `VOUCHER` atau hapus `promo` pada PRICES.
 */
export const VOUCHER = {
  code: "AKHIRTAHUN",
  name: "Voucher Akhir Tahun",
  until: "25 Desember 2026",
};

export type PlanPrice = {
  /** Harga normal dalam rupiah. */
  normal: number;
  /** Harga setelah voucher; kosong bila diskonnya berupa persentase. */
  promo?: number;
  /** Harga dimulai dari (paket yang cakupannya bervariasi). */
  from?: boolean;
  /** Diskon maksimum dalam persen (paket tanpa harga promo tetap). */
  maxDiscountPct?: number;
};

/** Kunci harus sama dengan `paket` di Harga.tsx dan PACKAGE_OPTIONS. */
export const PRICES: Record<string, PlanPrice> = {
  Starter: { normal: 1_200_000, promo: 890_000 },
  "Business Website": { normal: 2_000_000, promo: 1_750_000 },
  Custom: { normal: 2_700_000, from: true, maxDiscountPct: 30 },
};

/** 1200000 → "Rp1.200.000" (pemisah ribuan titik, sesuai EYD/KBBI). */
export const rupiah = (n: number) =>
  "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/**
 * Tiga jalur CTA berdasarkan niat pengunjung — masing-masing membuka WhatsApp
 * dengan pesan berbeda, supaya chat yang masuk langsung jelas kebutuhannya.
 */
export const WA_NEW_SITE =
  "Halo, saya ingin membuat *website baru* untuk bisnis saya.\n\nNama bisnis: *[ ]*\nBidang usaha: *[ ]*\nKebutuhan website: *[ ]*";

export const WA_FIX_SITE =
  "Halo, saya ingin *memperbaiki website* bisnis saya yang sudah ada.\n\nNama bisnis: *[ ]*\nAlamat website: *[ ]*\nYang ingin diperbaiki: *[ ]*";
