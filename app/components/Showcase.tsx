"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Section from "./Section";
import CTAButton from "./CTAButton";
import { CTA_LABEL, WA_DEFAULT } from "@/app/lib/constants";

/**
 * 04 · Contoh Hasil Kerja — grid dua kolom yang bersih (gaya referensi "Projects"):
 * judul besar di kiri, deskripsi di kanan, lalu kartu proyek: gambar, nama,
 * satu kalimat manfaat, dan tag.
 *
 * Dua proyek pilihan (Nusaraya & Gatra) tampil lebih dulu sebagai "Curated
 * project"; proyek lainnya menyusul di grid, dibuka bertahap lewat "Lihat semua".
 *
 * REQ-C5A.1 — judul memakai "Contoh Hasil Kerja", bukan "Portofolio".
 * REQ-C5A.4 — kalimat di tiap kartu menjelaskan manfaat website bagi calon pembeli.
 * REQ-C5A.5 — tanpa angka hasil / testimoni.
 *
 * Gambar = tangkapan layar hero tiap website (WebP di /img/porto-web).
 */
type Project = {
  slug: string;
  name: string;
  kind: string;
  cat: string;
  img: string;
  alt: string;
  line: string;
};

/* Proyek pilihan — selalu tampil di atas */
const curated: Project[] = [
  {
    slug: "nusaraya",
    name: "Nusaraya Vanilla",
    kind: "Vanili",
    cat: "Supplier & Distributor",
    img: "/img/porto-web/nusaraya.webp",
    alt: "Website Nusaraya Vanilla — eksportir vanili Indonesia",
    line: "Membantu calon pembeli memahami asal produk dan ketertelusuran vanili sebelum menghubungi supplier.",
  },
  {
    slug: "gatra",
    name: "Gatra",
    kind: "Batik Tulis",
    cat: "Brand & Produk",
    img: "/img/porto-web/gatra-v2.webp",
    alt: "Website Gatra — batik tulis & tekstil Indonesia",
    line: "Memperkenalkan proses dan nilai di balik produk batik, sehingga calon pembeli dapat mengenal karakter brand lebih jauh.",
  },
];

/* Proyek lainnya — 4 pertama tampil di desktop, 2 di HP, sisanya lewat "Lihat semua" */
const others: Project[] = [
  {
    slug: "hayati",
    name: "Hayati House",
    kind: "Greenhouse & Hidroponik",
    cat: "",
    img: "/img/porto-web/hayati-house-v2.webp",
    alt: "Website Hayati House — solusi greenhouse untuk pertanian modern",
    line: "Memperlihatkan fasilitas dan hasil proyek greenhouse untuk membantu calon pelanggan memahami kapabilitas bisnis.",
  },
  {
    slug: "pesiarkan",
    name: "Pesiarkan",
    kind: "Travel Agency",
    cat: "Hospitality",
    img: "/img/porto-web/pesiarkan.webp",
    alt: "Website Pesiarkan — travel agency Yogyakarta",
    line: "Membantu calon wisatawan mengenal destinasi dan pengalaman wisata sebelum melakukan pemesanan.",
  },
  {
    slug: "psikora",
    name: "Psikora",
    kind: "Konseling Psikologi",
    cat: "Jasa Profesional",
    img: "/img/porto-web/psikora-v2.webp",
    alt: "Website Psikora — layanan konseling psikologi",
    line: "Memudahkan calon klien mengenal layanan konseling dan mendapatkan informasi sebelum memulai konsultasi.",
  },
  {
    slug: "sakhia",
    name: "Sakhia",
    kind: "Bali",
    cat: "Gorden Custom",
    img: "/img/porto-web/sakhia-v3.webp",
    alt: "Website Sakhia — gorden custom Bali",
    line: "Membantu calon pelanggan menemukan inspirasi dan melihat hasil pemasangan sebagai referensi sebelum memesan.",
  },
  {
    slug: "aruna",
    name: "Aruna Energi",
    kind: "Panel Surya",
    cat: "Energi Terbarukan",
    img: "/img/porto-web/aruna-energi-v2.webp",
    alt: "Website Aruna Energi — panel surya Indonesia",
    line: "Memperjelas penawaran solusi energi surya dan membantu calon pelanggan memahami layanan perusahaan.",
  },
  {
    slug: "niken",
    name: "Niken Ecoprint",
    kind: "Balikpapan",
    cat: "Fashion",
    img: "/img/porto-web/niken-ecoprint.webp",
    alt: "Website Niken Ecoprint — fashion ecoprint dari Balikpapan",
    line: "Memperluas jangkauan presentasi produk melalui website berbahasa Inggris untuk calon pembeli internasional.",
  },
  {
    slug: "freshville",
    name: "Freshville",
    kind: "Sayuran Premium",
    cat: "Supplier B2B",
    img: "/img/porto-web/freshville.webp",
    alt: "Website Freshville — sayuran premium untuk dapur profesional",
    line: "Memperjelas target pasar restoran dan hotel, sehingga calon mitra lebih mudah mengenali relevansi produk Freshville.",
  },
];

const TOTAL = curated.length + others.length;
/** Banyak proyek "lainnya" yang tampil sebelum "Lihat semua" di HP (CSS memakai angka ini) */
const MOBILE_VISIBLE = 2;

const SELECT_EVENT = "showcase:select";

/** Dipanggil dari section lain (kartu Untuk Siapa): gulir ke proyek dengan
 *  `slug` itu dan beri sorotan singkat. */
export function selectShowcase(slug: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_EVENT, { detail: slug }));
}

function Card({ p, flash, isCurated }: { p: Project; flash: boolean; isCurated?: boolean }) {
  return (
    <li
      id={"proyek-" + p.slug}
      className={"sc-card" + (isCurated ? " sc-card--curated" : "") + (flash ? " is-flash" : "")}
    >
      <div className="sc-media">
        <Image
          src={p.img}
          alt={p.alt}
          fill
          sizes="(max-width: 767px) 92vw, 620px"
          unoptimized
          priority={!!isCurated}
          className="sc-img"
        />
        {isCurated && <span className="sc-badge">Curated</span>}
        <span className="sc-corner" aria-hidden="true" />
      </div>
      <h3 className="sc-name">{p.name}</h3>
      <p className="sc-line">{p.line}</p>
      <ul className="sc-tags">
        {p.cat && <li>{p.cat}</li>}
        <li>{p.kind}</li>
      </ul>
    </li>
  );
}

export default function Showcase() {
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      /* Buka daftar hanya bila kartu tujuannya memang tersembunyi (offsetParent null) */
      if (document.getElementById("proyek-" + slug)?.offsetParent === null) setOpen(true);
      setFlash(slug);
      /* Dua frame: beri waktu kartu yang tadinya tersembunyi muncul sebelum digulir */
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          document
            .getElementById("proyek-" + slug)
            ?.scrollIntoView({ behavior: "smooth", block: "center" })
        )
      );
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setFlash(null), 2200);
    };
    window.addEventListener(SELECT_EVENT, onSelect);
    return () => {
      window.removeEventListener(SELECT_EVENT, onSelect);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <Section id="contoh" track="demo" surface="cream">
      <header className="sc-head">
        <h2 className="sc-title">Contoh hasil kerja</h2>
        <p className="sc-desc">
          Website yang dirancang berdasarkan kebutuhan bisnis.
        </p>
      </header>

      {/* Proyek pilihan */}
      <div className="sc-label">
        <span>Curated project</span>
        <span>{String(curated.length).padStart(2, "0")}</span>
      </div>
      <ul className="sc-grid">
        {curated.map((p) => (
          <Card key={p.slug} p={p} flash={flash === p.slug} isCurated />
        ))}
      </ul>

      {/* Proyek lainnya */}
      <div className="sc-label sc-label--second">
        <span>Proyek lainnya</span>
        <span>{String(others.length).padStart(2, "0")}</span>
      </div>
      <ul className={"sc-grid sc-grid--more" + (open ? " is-open" : "")}>
        {others.map((p) => (
          <Card key={p.slug} p={p} flash={flash === p.slug} />
        ))}
      </ul>

      {/* Satu pintu ke konsultasi setelah bukti terkuat */}
      <div className="sc-actions">
        {!open && (
          <button type="button" className="sc-more" onClick={() => setOpen(true)}>
            Lihat semua {TOTAL} proyek
          </button>
        )}
        <CTAButton location="showcase" message={WA_DEFAULT}>
          {CTA_LABEL}
        </CTAButton>
      </div>

      <style>{`
        /* Garis tipis di batas atas section — pemisah dari Untuk Siapa (sama-sama krem) */
        #contoh { border-top: 1px solid var(--color-ink-08); }

        /* ── Header: judul kiri, deskripsi kanan, garis tipis di bawah ── */
        .sc-head {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          gap: 24px 48px;
          align-items: start;
          padding-bottom: clamp(28px, 3.5vw, 48px);
          margin-bottom: clamp(28px, 3.5vw, 48px);
          border-bottom: 1px solid rgba(26, 26, 26, 0.12);
        }
        .sc-title {
          margin: 0;
          /* Sama dengan headline hero (ukuran, bobot, tracking): tidak boleh lebih besar */
          font-size: clamp(34px, min(3.6vw, 6.8vh), 64px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.035em;
          color: var(--color-studio-ink);
          text-wrap: balance;
        }
        .sc-desc {
          margin: 0;
          padding-top: clamp(6px, 1.2vw, 18px);
          max-width: 26em;
          font-size: 16px;
          line-height: 1.55;
          color: var(--color-ink-60);
        }

        /* ── Label kelompok: "Curated project 02" / "Proyek lainnya 07" ── */
        .sc-label {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin: 0 0 clamp(18px, 2vw, 26px);
          font-size: 12px;
          line-height: 1;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-ink-60);
        }
        .sc-label span:first-child { color: var(--color-studio-ink); font-weight: 500; }
        .sc-label--second {
          margin-top: clamp(56px, 7vw, 104px);
          padding-top: clamp(18px, 2vw, 26px);
          border-top: 1px solid rgba(26, 26, 26, 0.12);
        }

        /* ── Grid dua kolom, jarak vertikal lega ── */
        .sc-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: clamp(12px, 1.2vw, 20px);
          row-gap: clamp(44px, 5.2vw, 80px);
        }
        .sc-card { margin: 0; scroll-margin-top: 120px; }

        .sc-media {
          position: relative;
          /* Sama dengan rasio tangkapan layar (2:1) — teks di sisi kiri hero tidak terpotong */
          aspect-ratio: 2 / 1;
          overflow: hidden;
          border-radius: 4px;
          background: #e9e9e2;
          transition: box-shadow 0.4s ease;
        }
        .sc-img {
          object-fit: cover;
          object-position: center top;
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sc-card:hover .sc-img { transform: scale(1.035); }
        /* Penanda pojok kecil (pengganti aksen oranye referensi) */
        .sc-corner {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 9px;
          height: 9px;
          border-top: 2px solid #fff;
          border-right: 2px solid #fff;
          filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.45));
        }
        .sc-badge {
          position: absolute;
          left: 14px;
          bottom: 14px;
          padding: 7px 12px;
          border-radius: 9999px;
          background: var(--color-card-white);
          color: var(--color-studio-ink);
          font-size: 11px;
          line-height: 1;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          box-shadow: 0 6px 16px -8px rgba(0, 0, 0, 0.45);
        }
        .sc-card.is-flash .sc-media { box-shadow: 0 0 0 3px var(--color-studio-ink); }

        .sc-name {
          margin: clamp(20px, 2vw, 28px) 0 0;
          font-size: clamp(20px, 1.9vw, 26px);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--color-studio-ink);
        }
        .sc-card--curated .sc-name { font-size: clamp(24px, 2.4vw, 34px); }
        .sc-line {
          margin: 10px 0 0;
          max-width: 34em;
          font-size: 15px;
          line-height: 1.5;
          color: var(--color-ink-60);
        }
        .sc-tags {
          list-style: none;
          margin: 18px 0 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .sc-tags li {
          font-size: 11px;
          line-height: 1;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 8px 12px;
          border: 1px solid var(--color-ink-20);
          border-radius: 9999px;
          color: var(--color-studio-ink);
        }

        /* Sebelum "Lihat semua": desktop menampilkan 4 proyek lainnya */
        .sc-grid--more:not(.is-open) .sc-card:nth-child(n + 5) { display: none; }

        .sc-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: clamp(40px, 5vw, 72px);
        }
        .sc-more {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 14px var(--spacing-32);
          border: 1px solid var(--color-studio-ink);
          border-radius: var(--radius-lg);
          background: transparent;
          color: var(--color-studio-ink);
          font: inherit;
          font-size: var(--text-body);
          line-height: 1;
          letter-spacing: -0.3px;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .sc-more:hover { background: var(--color-studio-ink); color: var(--color-card-white); }

        @media (max-width: 767px) {
          .sc-head { grid-template-columns: 1fr; gap: 16px; }
          .sc-grid { grid-template-columns: 1fr; }
          /* HP: ${MOBILE_VISIBLE} proyek lainnya dulu, sisanya lewat "Lihat semua" */
          .sc-grid--more:not(.is-open) .sc-card:nth-child(n + ${MOBILE_VISIBLE + 1}) { display: none; }
          .sc-actions { flex-direction: column; }
          .sc-actions a, .sc-more { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sc-img { transition: none; }
          .sc-card:hover .sc-img { transform: none; }
        }
      `}</style>
    </Section>
  );
}
