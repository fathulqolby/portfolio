// All the text on the site lives here, so updating the portfolio means editing this one file.

export const profile = {
  firstName: "Fathul",
  lastName: "Qolby",
  roles: ["AI Developer", "Vibe Coder", "Informatika UMM"],
  status: "Terbuka untuk magang",
  email: "fathulqolby6@gmail.com",
  photo: "/img/fathul-cutout.png",
};

export const skills = ["AI Development", "Vibe Coding", "Prompt Engineering", "Frontend", "UI Design", "Three.js"];

export const about = {
  statement:
    "Saya percaya AI bukan pengganti pembuat, melainkan pengungkit. Ide yang dulu butuh satu tim kini bisa dirancang, dibangun, dan diuji dalam hitungan hari, selama arah, rasa, dan kualitasnya tetap dijaga oleh manusia di belakangnya.",
  highlight: "pengungkit.",
  facts: [
    { label: "Studi", value: "Teknik Informatika, UMM" },
    { label: "Fokus", value: "AI & vibe coding" },
    { label: "Alat favorit", value: "Claude Code, Figma, React" },
  ],
};

export type TimelineItem = { when: string; title: string; detail: string; todo?: string };

export const education: TimelineItem[] = [
  { when: "2025 — Sekarang", title: "Universitas Muhammadiyah Malang", detail: "Teknik Informatika · S1 · Fakultas Teknik" },
];

export const experience: TimelineItem[] = [
  {
    when: "Maret 2026",
    title: "GENsi 7 Days Challenge",
    detail: "Akselerasi Literasi Digital & AI · Indosat Ooredoo Hutchison × Nokia",
  },
  {
    when: "2026",
    title: "Workshop SKJ",
    detail: "Network & Cybersecurity · membangun dashboard NetSentinel",
    todo: "cek tahun & peran",
  },
];

export type Project = {
  kind: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  todo?: string;
};

export const projects: Project[] = [
  {
    kind: "Dashboard keamanan",
    title: "NetSentinel",
    description:
      "Command center untuk intelijen jaringan, domain, dan ancaman. Temuan terbuka, indikator yang dipantau, aktivitas jaringan, dan skor postur keamanan dalam satu layar.",
    tags: ["Workshop SKJ", "Cybersecurity", "Vibe coding"],
    image: "/img/netsentinel.jpg",
    alt: "Tampilan Command Center NetSentinel dengan ringkasan temuan, grafik aktivitas jaringan, dan skor keamanan",
    todo: "draf: lengkapi peran & hasil",
  },
  {
    kind: "Website perusahaan",
    title: "Surya Borneo Industri",
    description:
      "Company profile untuk ekosistem industri di Kalimantan Tengah: maritim, logistik, pergudangan, dan hilirisasi. Dirancang di Figma dengan style guide sendiri, lalu dibangun menjadi website.",
    tags: ["Figma", "Style guide", "Website"],
    image: "/img/sbi-site.jpg",
    alt: "Hero website Surya Borneo Industri dengan foto kawasan industri dan pelabuhan",
    todo: "draf: lengkapi peran & hasil",
  },
  {
    kind: "UI e-commerce",
    title: "KickStore UI",
    description:
      "Desain toko sepatu online: landing page, halaman detail produk, style guide warna dan tipografi, serta komponen bervarian seperti tombol dan kartu produk.",
    tags: ["Figma", "Design system", "E-commerce"],
    image: "/img/kickstore.jpg",
    alt: "File Figma KickStore UI berisi landing page, style guide, dan komponen",
    todo: "draf: lengkapi peran & hasil",
  },
];

export const certificates = [
  {
    date: "Maret 2026",
    title: "7 Days Challenge: Literasi Digital & AI",
    issuer: "GENsi (Generasi Terkoneksi) · Indosat Ooredoo Hutchison × Nokia",
    image: "/img/gensi.jpg",
    alt: "Sertifikat penyelesaian GENsi Generasi Terkoneksi",
  },
];

export const socials = [
  { label: "LinkedIn", handle: "Fathul Qolby", href: "https://www.linkedin.com/in/fathul-qolby-0a274b341/" },
  { label: "GitHub", handle: "@fathulqolby", href: "https://github.com/fathulqolby" },
  { label: "Instagram", handle: "@ftthul_", href: "https://www.instagram.com/ftthul_/" },
];
