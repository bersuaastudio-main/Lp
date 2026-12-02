import Section from "./Section";

/** 09 · Pertanyaan */
const faqs = [
  {
    q: "Apa saja yang perlu saya siapkan?",
    a: "Cukup materi yang sudah Anda punya: logo, foto, dan profil bisnis. Yang belum lengkap, kita susun bersama.",
  },
  {
    q: "Berapa lama website saya selesai?",
    a: "Starter selesai dalam 3–4 hari kerja dan Business Website dalam 5–7 hari kerja, dihitung sejak materi Anda lengkap. Waktu pengerjaan paket Custom disepakati sesuai cakupan.",
  },
  {
    q: "Apakah ada biaya tambahan di luar paket?",
    a: "Harga paket sudah termasuk semua fitur yang tertulis. Kalau ada kebutuhan tambahan seperti integrasi, kita bicarakan dulu sebelum mulai.",
  },
  {
    q: "Apakah saya bisa request desain?",
    a: "Bisa. Bawa referensi website favorit Anda, lalu kami sesuaikan gaya, warna, dan tipografinya dengan brand Anda.",
  },
  {
    q: "Apakah saya bisa melakukan revisi?",
    a: "Bisa. Business Website mendapat 2 kali revisi, dan paket Custom mendapat revisi tanpa batas. Revisi dijalankan pada tahap review.",
  },
  {
    q: "Apakah saya mendapatkan support setelah website selesai?",
    a: "Ya. Setiap paket mendapat bantuan teknis selama 30 hari setelah website aktif. Hubungi kami lewat WhatsApp. Setelah itu tersedia layanan pemeliharaan.",
  },
  {
    q: "Apakah website dan domain menjadi milik saya?",
    a: "Ya. Website dan domain milik Anda, dan Anda bisa mengaksesnya tanpa bergantung pada Bersua.",
  },
];

/* FAQPage JSON-LD dibangkitkan dari array `faqs` di atas, jadi teksnya selalu
 * sama dengan yang terlihat pengunjung (syarat Google untuk rich result). */
const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQ() {
  return (
    <Section
      id="faq"
      track="faq"
      heading="Yang biasanya ditanyakan."
      surface="white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD).replace(/</g, "\\u003c") }}
      />
      <div>
        {faqs.map((f) => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <div className="faq-body">
              <p>{f.a}</p>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
