"use client";

import Section from "./Section";
import CTAButton from "./CTAButton";
import CarouselDots from "./CarouselDots";
import { openLeadForm } from "./LeadForm";
import { useEffect, useState } from "react";
import { useVoucher, setVoucher } from "@/app/lib/voucher";

import {
  CTA_LABEL,
  WA_DEFAULT,
  waPackage,
  waChoosePackage,
  PRICES,
  VOUCHER,
  rupiah,
} from "@/app/lib/constants";

/* ─── Harga ───────────────────────────────────────────────────────────────────
 * Struktur mengikuti referensi: judul di atas, kartu voucher, lalu tiga kartu.
 * Tiap kartu = panel atas (label, nama, harga, deskripsi, tombol) yang terbaca
 * dalam sekali lihat, lalu daftar isi paket dan satu baris syarat di bawahnya.
 * Harga normal tampil lebih dulu; harga coret baru muncul setelah pengunjung
 * mengaktifkan voucher (status dibagi dengan LeadForm lewat app/lib/voucher.ts).
 * `id` dipakai untuk tracking (pricing_<id>) — jangan diganti.
 * `paket` harus sama dengan kunci PRICES dan PACKAGE_OPTIONS di constants.ts.
 * --------------------------------------------------------------------------- */

/* Jumlah fitur yang terlihat di HP sebelum "Tampilkan semuanya" ditekan */
const COLLAPSED_COUNT = 4;

type Plan = {
  id: string;
  step: string;
  title: string;
  description: string;
  listLabel: string;
  items: string[];
  meta: string;
  cta: string;
  paket: string;
  waMessage: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "launch",
    step: "01 / Mulai",
    title: "Starter",
    description:
      "Untuk bisnis yang ingin memperkenalkan perusahaan dan produk dalam satu halaman.",
    listLabel: "Yang Anda dapatkan",
    items: [
      "Website premium satu halaman hingga 7 bagian",
      "Profil bisnis dan produk utama",
      "Tombol WhatsApp untuk menghubungi bisnis Anda",
      "Tampilan optimal di ponsel dan desktop",
      "Domain dan hosting selama 1 tahun",
      "Bantuan teknis 30 hari setelah website aktif",
      "SEO dasar",
    ],
    meta: "Pengerjaan 3–4 hari kerja*",
    cta: "Pilih Starter",
    paket: "Starter",
    waMessage: waChoosePackage("Starter"),
  },
  {
    id: "build",
    step: "02 / Tumbuh",
    title: "Business Website",
    description: "Untuk usaha yang ingin membangun kredibilitas di mata pelanggan.",
    listLabel: "Semua fitur Starter, ditambah:",
    items: [
      "Website 5–10 halaman",
      "Desain lebih khusus dan premium",
      "Profil perusahaan, tentang kami, layanan, dan kontak",
      "Katalog produk atau jasa",
      "Formulir permintaan penawaran",
      "Fondasi SEO on-page dan analitik dasar",
      "2 kali revisi",
      "Email dengan nama usaha",
      "Bantuan teknis 30 hari setelah website aktif",
    ],
    meta: "Pengerjaan 5–7 hari kerja*",
    cta: "Pilih Business Website",
    paket: "Business Website",
    waMessage: waChoosePackage("Business Website"),
    featured: true,
  },
  {
    id: "custom",
    step: "03 / Kebutuhan khusus",
    title: "Custom Premium Website",
    description: "Untuk perusahaan yang ingin tampil eksklusif di hadapan klien dan mitra.",
    listLabel: "Yang Anda dapatkan",
    items: [
      "Katalog produk berskala besar",
      "Sistem pemesanan atau toko daring",
      "Integrasi CMS agar konten dapat dikelola secara mandiri",
      "Dasbor operasional",
      "Email dengan nama usaha",
      "Revisi tanpa batas",
    ],
    meta: "Cakupan, harga akhir, dan waktu pengerjaan disesuaikan dengan kebutuhan.",
    cta: CTA_LABEL,
    paket: "Custom",
    waMessage: waPackage("Custom Premium Website"),
  },
];

function Check() {
  return (
    <span className="pr-check" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
        <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Price({ paket, voucher }: { paket: string; voucher: boolean }) {
  const p = PRICES[paket];
  if (p.from) {
    return (
      <>
        <p className="pr-price">
          <span className="pr-unit">Mulai dari</span>
          <span className="pr-amount">{rupiah(p.normal)}</span>
        </p>
        <p className={`pr-save${voucher ? " is-on" : ""}`} aria-live="polite">
          {voucher ? `Diskon hingga ${p.maxDiscountPct}% dengan voucher` : " "}
        </p>
      </>
    );
  }
  const on = voucher && p.promo !== undefined;
  return (
    <>
      <p className="pr-price">
        {on && <s className="pr-strike">{rupiah(p.normal)}</s>}
        <span className="pr-amount">{rupiah(on ? p.promo! : p.normal)}</span>
      </p>
      <p className={`pr-save${on ? " is-on" : ""}`} aria-live="polite">
        {on ? `Hemat ${rupiah(p.normal - p.promo!)} dengan voucher` : " "}
      </p>
    </>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const voucher = useVoucher(plan.paket);
  /* Di HP daftar fitur diringkas dulu; tombol membuka semuanya */
  const [open, setOpen] = useState(false);
  return (
    <article className={`pr-card${plan.featured ? " is-featured" : ""}`}>
      <div className="pr-top">
        <div className="pr-step-row">
          <p className="pr-step">{plan.step}</p>
          {plan.featured && <span className="pr-badge">Pilihan utama</span>}
        </div>

        <h3 className="pr-title">{plan.title}</h3>
        <p className="pr-desc">{plan.description}</p>

        <Price paket={plan.paket} voucher={voucher} />

        <CTAButton
          location={`pricing_${plan.id}`}
          paket={plan.paket}
          message={plan.waMessage}
          className="pr-cta"
          inverted={plan.featured}
        >
          {plan.cta}
        </CTAButton>
      </div>

      <VoucherStrip paket={plan.paket} id={plan.id} />

      <div className="pr-bottom">
        <p className="pr-list-label">{plan.listLabel}</p>
        <ul className={`pr-list${open ? "" : " is-collapsed"}`}>
          {plan.items.map((item) => (
            <li key={item}>
              <Check />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {plan.items.length > COLLAPSED_COUNT && (
          <button
            type="button"
            className="pr-more"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Sembunyikan" : "Tampilkan semuanya"}
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        <p className="pr-meta">{plan.meta}</p>
      </div>
    </article>
  );
}

/* Bentuk bintang bergerigi (badge hadiah): 12 lekuk, dihitung sekali di modul. */
const BURST = Array.from({ length: 96 }, (_, i) => {
  const t = (i / 96) * Math.PI * 2;
  const r = 26 + 2.6 * Math.cos(12 * t);
  return `${(28 + r * Math.cos(t)).toFixed(2)},${(28 + r * Math.sin(t)).toFixed(2)}`;
}).join(" ");

/* Voucher di tiap kartu: satu klik mengaktifkan harga coret paket itu dan
 * langsung membuka form leads, yang menampilkan rincian seperti invoice. */
function VoucherStrip({ paket, id }: { paket: string; id: string }) {
  const on = useVoucher(paket);
  const p = PRICES[paket];
  const benefit = p.from
    ? `Diskon hingga ${p.maxDiscountPct}% untuk paket Custom`
    : `Hemat ${rupiah(p.normal - (p.promo ?? p.normal))} untuk paket ${paket}`;
  return (
    <button
      type="button"
      className={`pr-voucher${on ? " is-on" : ""}`}
      aria-pressed={on}
      onClick={() => {
        /* Klik = voucher aktif + langsung ke form dengan rincian harga */
        setVoucher(paket, true);
        openLeadForm({ location: `pricing_${id}_voucher`, paket });
      }}
    >
      <span className="pr-voucher-text">
        <strong>{on ? "Voucher aktif:" : `${VOUCHER.name}:`}</strong>{" "}
        <span className="pr-voucher-dash">
          {on ? "harga sudah dipotong" : benefit}
        </span>
        <span className="pr-voucher-until">Berlaku hingga {VOUCHER.until}</span>
      </span>
      <span className="pr-voucher-badge" aria-hidden="true">
        <svg viewBox="0 0 56 56" width="56" height="56">
          <polygon points={BURST} fill="currentColor" />
        </svg>
        <svg className="pr-voucher-glyph" viewBox="0 0 24 24" width="24" height="24" fill="none">
          {on ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </span>
    </button>
  );
}

export default function Harga() {
  /* Petunjuk geser di HP: hilang setelah pengunjung menggeser kartu */
  const [swiped, setSwiped] = useState(false);
  useEffect(() => {
    const el = document.getElementById("pr-grid");
    if (!el) return;
    /* Pakai sentuhan/roda, bukan scroll: carousel otomatis bergeser ke paket utama saat dimuat */
    const hide = () => setSwiped(true);
    el.addEventListener("touchmove", hide, { passive: true, once: true });
    el.addEventListener("wheel", hide, { passive: true, once: true });
    return () => {
      el.removeEventListener("touchmove", hide);
      el.removeEventListener("wheel", hide);
    };
  }, []);
  return (
    <Section id="harga" track="harga" surface="cream">
      <div className="pr-shell">
        {/* Judul */}
        <header className="pr-banner">
          <h2 className="pr-banner-title">
            Pilih solusi yang sesuai{" "}
            <br />
            kebutuhan bisnis Anda.
          </h2>
          <p className="pr-banner-sub">
            Mulai dari satu halaman, tambah saat bisnis Anda butuh.
          </p>
        </header>

        {/* Tiga kartu */}
        <div className="pr-grid" id="pr-grid">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </div>
      {!swiped && (
        <p className="pr-swipe" aria-hidden="true">
          <span className="pr-swipe-arrow">←</span>
          Geser untuk melihat paket lain
          <span className="pr-swipe-arrow is-right">→</span>
        </p>
      )}
      {/* Di HP carousel dibuka di paket utama (Business Website) */}
      <CarouselDots
        targetId="pr-grid"
        count={PLANS.length}
        start={Math.max(0, PLANS.findIndex((p) => p.featured))}
        label="Pilih paket"
      />

      <p className="pr-footnote">
        *Estimasi mulai setelah materi lengkap. Belum yakin paket mana yang
        tepat?{" "}
        <CTAButton location="pricing_consult" message={WA_DEFAULT} variant="link">
          {CTA_LABEL}
        </CTAButton>
      </p>

      <style>{`
        #harga .sec-body { border-top: none; padding-top: 0; }

        /* ── Wadah abu muda yang membingkai banner + kartu (seperti referensi) ── */
        /* Latar hitam menyambung section Contoh hasil kerja di atasnya;
           bingkai tipis transparan menggantikan bingkai abu muda */
        .pr-shell {
          background: #efefe8;
          border-radius: 24px;
          padding: 10px;
        }

        /* ── Banner ── */
        .pr-banner {
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          padding: clamp(20px, 3vw, 36px) clamp(16px, 2.4vw, 28px) clamp(18px, 2.4vw, 28px);
          color: var(--color-studio-ink);
          background: transparent;
        }
        .pr-banner-title {
          margin: 0;
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 400;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }
        .pr-banner-sub {
          margin: 14px 0 0;
          max-width: 30em;
          font-size: 16px;
          line-height: 1.5;
          color: var(--color-ink-60);
        }

        /* ── Grid kartu ── */
        .pr-grid {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-top: 10px;
        }

        .pr-card {
          display: flex;
          flex-direction: column;
          background: var(--color-card-white);
          border-radius: 18px;
          padding: 10px;
          box-shadow: 0 0 0 1px var(--color-ink-08);
        }
        /* Paket utama: kartu gelap bergradasi agar langsung menonjol di antara dua kartu terang */
        .pr-card.is-featured {
          position: relative;
          overflow: hidden;
          color: var(--color-card-white);
          background:
            radial-gradient(120% 70% at 85% 0%, rgba(214, 196, 160, 0.38) 0%, rgba(214, 196, 160, 0) 60%),
            linear-gradient(165deg, #4a4843 0%, #262624 45%, #121212 100%);
          box-shadow: 0 24px 48px -24px rgba(26, 26, 26, 0.55);
        }
        .is-featured .pr-top {
          background: rgba(255, 255, 255, 0.07);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
        }
        .is-featured .pr-step,
        .is-featured .pr-desc,
        .is-featured .pr-list-label,
        .is-featured .pr-meta { color: rgba(255, 255, 255, 0.68); }
        .is-featured .pr-title,
        .is-featured .pr-price,
        .is-featured .pr-list li { color: var(--color-card-white); }
        .is-featured .pr-badge {
          background: var(--color-card-white);
          color: var(--color-studio-ink);
        }

        /* Panel atas — semua yang perlu dibaca dalam sekali lihat */
        .pr-top {
          background: #f6f6f2;
          border-radius: 12px;
          padding: clamp(20px, 2vw, 28px);
          display: flex;
          flex-direction: column;
        }
        .pr-step-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-height: 26px;
        }
        .pr-step {
          margin: 0;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-ink-60);
        }
        .pr-badge {
          font-size: 12px;
          line-height: 1;
          padding: 7px 10px;
          border-radius: 9999px;
          background: var(--color-studio-ink);
          color: var(--color-card-white);
          white-space: nowrap;
        }
        .pr-title {
          margin: 14px 0 0;
          font-size: clamp(24px, 2vw, 28px);
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--color-studio-ink);
        }
        .pr-desc {
          margin: 10px 0 0;
          font-size: 15px;
          line-height: 1.5;
          color: var(--color-ink-60);
          min-height: 4.5em; /* tiga baris — harga & tombol sejajar antar kartu */
        }
        .pr-price {
          margin: 24px 0 6px;
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 4px 8px;
          color: var(--color-studio-ink);
        }
        .pr-amount {
          font-size: clamp(30px, 2.6vw, 38px);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.03em;
        }
        .pr-unit { font-size: 14px; color: var(--color-ink-60); }
        .is-featured .pr-unit { color: rgba(255, 255, 255, 0.68); }
        .pr-strike {
          font-size: 16px;
          color: var(--color-ink-60);
          text-decoration-thickness: 1.5px;
          animation: pr-pop 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .is-featured .pr-strike { color: rgba(255, 255, 255, 0.6); }
        @keyframes pr-pop {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pr-save {
          margin: 0 0 16px;
          min-height: 1.4em;
          font-size: 13px;
          line-height: 1.4;
          color: #15803d;
          font-weight: 500;
        }
        .is-featured .pr-save { color: #86efac; }

        /* ── Voucher di tiap kartu: kotak gelap, teks putih, badge hadiah merah ── */
        .pr-voucher {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          width: calc(100% - 4px);
          margin: 10px 2px 0;
          padding: 14px 14px 14px 18px;
          font: inherit;
          text-align: left;
          color: #fff;
          background: #2a2a2a;
          border: none;
          border-radius: 18px;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
        }
        .pr-voucher:hover { transform: translateY(-2px); }
        .pr-voucher:active { transform: scale(0.98); }
        .is-featured .pr-voucher { background: #1a1a1a; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12); }
        .pr-voucher-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 16px;
          line-height: 1.5;
          color: #fff;
        }
        .pr-voucher-text strong { font-weight: 700; }
        .pr-voucher-dash {
          text-decoration: underline dashed rgba(255, 255, 255, 0.55);
          text-decoration-thickness: 1px;
          text-underline-offset: 5px;
        }
        .pr-voucher-text strong,
        .pr-voucher-dash { display: inline; }
        .pr-voucher-until {
          display: block;
          font-size: 12px;
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.55);
        }
        .pr-voucher-badge {
          position: relative;
          flex: none;
          width: 56px;
          height: 56px;
          color: #f0503c;
          transition: color 0.3s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pr-voucher:hover .pr-voucher-badge { transform: rotate(12deg) scale(1.05); }
        .pr-voucher.is-on .pr-voucher-badge { color: #22a45d; }
        .pr-voucher-glyph {
          position: absolute;
          inset: 0;
          margin: auto;
          color: #fff;
        }

        .pr-top a.pr-cta {
          width: 100%;
          justify-content: center;
          text-align: center;
          padding: 14px 16px;
          border-radius: 10px;
        }

        /* Panel bawah — isi paket */
        .pr-bottom {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 22px clamp(14px, 1.6vw, 22px) 14px;
        }
        .pr-list-label {
          margin: 0 0 14px;
          font-size: 14px;
          color: var(--color-ink-60);
        }
        .pr-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }
        .pr-list li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-size: 15px;
          line-height: 1.45;
          color: var(--color-studio-ink);
        }
        .pr-check {
          flex: none;
          margin-top: 1px;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #15803d;
          background: rgba(22, 163, 74, 0.14);
        }
        .is-featured .pr-check { color: #86efac; background: rgba(74, 222, 128, 0.18); }
        .pr-more { display: none; }
        .pr-swipe { display: none; }
        .pr-more svg { transition: transform 0.3s ease; }
        .pr-more[aria-expanded="true"] svg { transform: rotate(180deg); }
        .pr-meta {
          margin: auto 0 0;
          padding-top: 22px;
          font-size: 13px;
          line-height: 1.5;
          color: var(--color-ink-60);
        }

        .pr-footnote {
          margin: var(--spacing-24) auto 0;
          max-width: 62em;
          text-align: center;
          font-size: 14px;
          line-height: 1.6;
          color: var(--color-ink-60);
        }

        /* ── Tablet & HP: kartu bertumpuk sesuai urutan 01–03 ── */
        @media (max-width: 1023px) {
          .pr-grid { grid-template-columns: 1fr; max-width: 560px; margin-inline: auto; }
          .pr-desc { min-height: 0; }
        }
        /* HP: kartu harga jadi carousel geser di dalam bingkai abu */
        @media (max-width: 767px) {
          .pr-swipe {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            margin: 12px 0 0;
            font-size: 13px;
            color: var(--color-ink-60);
          }
          .pr-swipe-arrow { display: inline-block; animation: pr-nudge-l 1.4s ease-in-out infinite; }
          .pr-swipe-arrow.is-right { animation-name: pr-nudge-r; }
          @keyframes pr-nudge-l { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-4px); } }
          @keyframes pr-nudge-r { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(4px); } }
          .pr-list.is-collapsed li:nth-child(n + 5) { display: none; }
          .pr-more {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            align-self: flex-start;
            margin-top: 14px;
            padding: 10px 0;
            font: inherit;
            font-size: 15px;
            color: inherit;
            background: none;
            border: none;
            cursor: pointer;
            text-decoration: underline;
            text-underline-offset: 4px;
          }
          .pr-grid {
            display: flex;
            max-width: none;
            gap: 8px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 4px;
          }
          .pr-grid::-webkit-scrollbar { display: none; }
          .pr-card { flex: 0 0 86%; scroll-snap-align: center; }
        }
        @media (max-width: 480px) {
          .pr-shell { padding: 6px; border-radius: 20px; }
          .pr-grid { margin-top: 8px; }
          .pr-banner { border-radius: 16px; }
          .pr-banner-title br { display: none; }
        }
      `}</style>
    </Section>
  );
}
