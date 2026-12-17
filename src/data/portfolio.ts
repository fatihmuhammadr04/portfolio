export type Lang = "id" | "en";

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  badge: string;
  accent: "cyan" | "indigo" | "emerald" | "violet";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  impact: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: "fulltime" | "intern" | "freelance";
  bullets: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
  icon: "megaphone" | "code" | "video" | "chart";
}

export interface PortfolioCopy {
  nav: {
    about: string;
    metrics: string;
    projects: string;
    experience: string;
    services: string;
    contact: string;
    status: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    summary: string;
    ctaPrimary: string;
    ctaSecondary: string;
    toolsLabel: string;
  };
  metrics: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: MetricItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitLive: string;
    items: ProjectItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabWork: string;
    tabEducation: string;
    workItems: ExperienceItem[];
    education: {
      degree: string;
      school: string;
      period: string;
      gpa: string;
      scholarship: string;
      earlier: { school: string; period: string }[];
    };
    organizations: {
      title: string;
      items: { role: string; org: string; period: string }[];
    };
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    whatsappLabel: string;
    whatsappAction: string;
    linkedinLabel: string;
    linkedinAction: string;
    locationLabel: string;
    footerNote: string;
  };
}

export const PROFILE = {
  name: "Fatih Muhammad Ridwansyah",
  initials: "FMR.",
  email: "fatihmuhammadr04@gmail.com",
  phoneDisplay: "(+62) 815-1366-4813",
  whatsappUrl: "https://wa.me/6281513664813",
  linkedinUrl: "https://www.linkedin.com/in/fatih-muhammad-ridwansyah",
  linkedinDisplay: "linkedin.com/in/fatih-muhammad-ridwansyah",
  location: "Citeureup, Bogor, Indonesia",
  alcUrl: "https://alc.asabisa.co.id",
  tools: [
    "Meta Ads",
    "Antigravity",
    "Claude Code",
    "Canva",
    "CapCut",
    "SEO",
    "Next.js",
    "MS Office",
  ],
};

export const PORTFOLIO_COPY: Record<Lang, PortfolioCopy> = {
  id: {
    nav: {
      about: "Tentang",
      metrics: "Dampak",
      projects: "Proyek",
      experience: "Pengalaman",
      services: "Layanan",
      contact: "Kontak",
      status: "Terbuka untuk Kerja & Proyek",
    },
    hero: {
      eyebrow: "Digital Marketing × Data Analytics × AI System Builder",
      headlinePrefix: "Menghubungkan ",
      headlineHighlight: "Strategi Konten & Meta Ads",
      headlineSuffix: " dengan Sistem Web Berbasis AI.",
      summary:
        "Saya Fatih Muhammad Ridwansyah — profesional digital marketing sejak 2024 yang tidak hanya merancang kampanye iklan dan konten, tetapi juga membangun landing page serta sistem LMS operasional menggunakan AI tools (Antigravity & Claude Code) untuk mendorong konversi nyata.",
      ctaPrimary: "Lihat Studi Kasus",
      ctaSecondary: "Rekrut / Kolaborasi",
      toolsLabel: "Stack & Tools Utama",
    },
    metrics: {
      eyebrow: "Verified Impact",
      title: "Dampak Terukur di Lapangan",
      subtitle:
        "Angka aktual dari sistem digital yang dibangun dan kampanye media sosial yang dikelola.",
      items: [
        {
          value: "200+",
          label: "Pendaftar Program di ALC",
          sublabel: "Sistem LMS alc.asabisa.co.id yang dibangun dengan AI tools",
          badge: "Web & LMS System",
          accent: "cyan",
        },
        {
          value: "24.429",
          label: "Tayangan Instagram",
          sublabel: "Insight Instagram AsaBisa dalam 30 hari terakhir",
          badge: "Reach & Awareness",
          accent: "indigo",
        },
        {
          value: "391",
          label: "Interaksi Konten",
          sublabel: "Engagement organik & promosi (30 hari terakhir)",
          badge: "Content Engagement",
          accent: "violet",
        },
        {
          value: "318",
          label: "Aktivitas Profil",
          sublabel: "Kunjungan & aksi profil dari audiens tertarget (30 hari)",
          badge: "Profile Conversion",
          accent: "emerald",
        },
      ],
    },
    projects: {
      eyebrow: "Featured Case Studies",
      title: "Proyek & Sistem yang Dibangun",
      subtitle:
        "Perpaduan eksekusi pemasaran digital, optimasi funnel, dan pengembangan sistem web.",
      visitLive: "Kunjungi Website",
      items: [
        {
          id: "alc-lms",
          title: "ALC — AsaBisa Learning Center (Sistem LMS)",
          category: "AI-Assisted Web System • Production",
          impact: "200+ Pendaftar Aktif",
          description:
            "Sistem pendaftaran dan pengelolaan program edukasi AsaBisa secara online. Dirancang dari alur sistem hingga implementasi langsung di lingkungan kerja menggunakan Antigravity dan Claude Code.",
          highlights: [
            "Menjaring lebih dari 200 pendaftar program edukasi secara terstruktur.",
            "Terintegrasi langsung dengan alur kampanye iklan dan landing page promosi.",
            "Digunakan aktif untuk operasional pendaftaran peserta di perusahaan.",
          ],
          stack: ["Antigravity", "Claude Code", "LMS Workflow", "Conversion Funnel"],
          liveUrl: "https://alc.asabisa.co.id",
          featured: true,
        },
        {
          id: "asabisa-lp",
          title: "Landing Page Program Edukasi AsaBisa",
          category: "Conversion Landing Page • Growth",
          impact: "Terhubung ke Funnel Iklan & ALC",
          description:
            "Website promosi program edukasi AsaBisa yang dirancang khusus sebagai titik konversi dari kampanye Meta Ads menuju pendaftaran peserta di sistem ALC.",
          highlights: [
            "Copywriting persuasif yang selaras dengan pesan iklan Meta Ads.",
            "Struktur halaman berorientasi konversi untuk memaksimalkan lead.",
          ],
          stack: ["Antigravity", "Copywriting", "Meta Ads Funnel", "UI/UX"],
        },
        {
          id: "asabisa-social",
          title: "AsaBisa Social Media & Meta Ads Engine",
          category: "Digital Marketing • Performance",
          impact: "24.429 Tayangan / 30 Hari",
          description:
            "Pengelolaan penuh strategi konten, desain visual, produksi video (planning, shooting, editing), serta kampanye Meta Ads untuk meningkatkan visibilitas dan konversi brand.",
          highlights: [
            "Mencapai 24.429 tayangan, 391 interaksi, dan 318 aktivitas profil dalam 30 hari.",
            "Menyelaraskan kalender konten organik dengan target kampanye berbayar.",
          ],
          stack: ["Meta Ads", "Canva", "CapCut", "Copywriting", "Analytics"],
        },
        {
          id: "indosat-data",
          title: "Optimasi Kampanye Berbasis Data — Indosat",
          category: "Data Monetization • Telecom",
          impact: "8 Bulan Magang Berbasis Data",
          description:
            "Menyesuaikan strategi kampanye berdasarkan brief klien di Indosat Ooredoo Hutchison, memastikan segmentasi audiens yang akurat dan alokasi budget yang efisien.",
          highlights: [
            "Menganalisis performa kampanye menggunakan tools analitik untuk insight periode berikutnya.",
            "Kolaborasi lintas tim kreatif & media untuk eksekusi strategi berbasis tren industri.",
          ],
          stack: ["Campaign Analytics", "Audience Targeting", "Budget Allocation", "Reporting"],
        },
      ],
    },
    experience: {
      eyebrow: "Career & Academic Track",
      title: "Pengalaman & Latar Belakang",
      subtitle:
        "Rekam jejak lintas industri: konsultan pajak & akuntansi, telekomunikasi, e-commerce, hingga teknologi B2B.",
      tabWork: "Pengalaman Kerja",
      tabEducation: "Pendidikan & Organisasi",
      workItems: [
        {
          role: "Digital Marketing & Web Development",
          company: "AsaBisa Tax & Accounting Services",
          location: "Depok",
          period: "Maret 2026 – Sekarang",
          type: "fulltime",
          bullets: [
            "Menyusun copywriting informatif dan persuasif sesuai strategi komunikasi brand di berbagai platform sosial media.",
            "Mendesain materi visual dan memproduksi konten video (perencanaan, pengambilan gambar, hingga editing).",
            "Merencanakan, menjalankan, serta memonitor kampanye Meta Ads untuk meningkatkan jangkauan dan target pemasaran.",
            "Membangun landing page edukasi dan sistem LMS (ALC – AsaBisa Learning Center) menggunakan AI tools (Antigravity & Claude Code).",
            "Menghubungkan aktivitas marketing dengan sistem digital (iklan, landing page, hingga pendaftaran peserta) secara terintegrasi.",
          ],
        },
        {
          role: "Digital Marketing (Magang)",
          company: "AsaBisa Mitra Consulting",
          location: "Depok",
          period: "Desember 2025 – Februari 2026",
          type: "intern",
          bullets: [
            "Menyusun copywriting dan kalender konten untuk berbagai platform media sosial.",
            "Mendesain materi visual dan memproduksi konten video dari tahap perencanaan hingga editing.",
            "Menjalankan serta memonitor kampanye Meta Ads untuk mendorong jangkauan dan engagement.",
          ],
        },
        {
          role: "Data Monetization Intern",
          company: "Indosat Ooredoo Hutchison",
          location: "Jakarta",
          period: "Februari – September 2025",
          type: "intern",
          bullets: [
            "Menyesuaikan strategi kampanye berdasarkan brief klien, target audiens, optimalisasi konten, dan alokasi budget.",
            "Menganalisis data performa kampanye menggunakan tools analitik untuk menghasilkan insight strategis.",
            "Bekerja sama dengan tim kreatif dan media dalam menerapkan pemasaran berbasis data sesuai tren industri.",
          ],
        },
        {
          role: "Content Creator Freelance",
          company: "BRAND'S",
          location: "Tangerang",
          period: "Januari – Mei 2025",
          type: "freelance",
          bullets: [
            "Menyusun ide konten kreatif untuk kebutuhan pemasaran e-commerce dan melakukan riset tren konsumen.",
            "Membuat konten video yang dioptimalkan per platform (Instagram, TikTok, Marketplace) untuk mendukung penjualan produk.",
          ],
        },
        {
          role: "Digital Marketing Intern",
          company: "DCConnect Global",
          location: "Jakarta",
          period: "Juli – Oktober 2024",
          type: "intern",
          bullets: [
            "Menulis dan mengelola konten digital yang dioptimalkan untuk SEO guna meningkatkan visibilitas brand.",
            "Mengatur kalender konten lintas platform dan melakukan data mining untuk analisis tren pasar.",
          ],
        },
      ],
      education: {
        degree: "S1 Manajemen dan Bisnis Syariah",
        school: "Institut Agama Islam Tazkia – Bogor, Jawa Barat",
        period: "2021 – 2025",
        gpa: "IPK 3.61",
        scholarship: "Penerima Beasiswa Utusan Daerah Kabupaten Bogor 2021",
        earlier: [
          { school: "SMAIT Daarul Qur'an Mulia – Gunung Sindur, Bogor", period: "2019 – 2021" },
          { school: "SMPQU Assalaam – Gunung Putri, Bogor", period: "2017 – 2019" },
        ],
      },
      organizations: {
        title: "Pengalaman Organisasi",
        items: [
          {
            role: "Staff Himpunan Mahasiswa Manajemen Bisnis Syariah",
            org: "Institut Agama Islam Tazkia",
            period: "2022 – 2023",
          },
          {
            role: "Ketua Pelaksana \"HIMMAH OLIMPIADE\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
          {
            role: "Wakil Ketua Pelaksana \"BIG SEMINAR\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
          {
            role: "Staff Acara \"DINAR\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
        ],
      },
    },
    services: {
      eyebrow: "Capabilities & Services",
      title: "Bagaimana Saya Membantu Tim & Klien",
      subtitle:
        "Tersedia untuk peran full-time (Digital Marketing, Ads, Business Dev) maupun proyek freelance terintegrasi.",
      items: [
        {
          icon: "megaphone",
          title: "Meta Ads & Performance Funnel",
          description:
            "Perencanaan, eksekusi, dan monitoring kampanye iklan Meta Ads yang terhubung langsung dengan landing page dan sistem konversi.",
          deliverables: ["Audience & Budget Strategy", "Ad Copy & Creative Testing", "Performance Reporting"],
        },
        {
          icon: "code",
          title: "AI-Assisted Landing Page & Web System",
          description:
            "Membangun website promosi, landing page konversi, hingga sistem operasional sederhana seperti LMS dengan cepat menggunakan AI workflow.",
          deliverables: ["Conversion Landing Page", "Custom LMS / Registration System", "Tracking & Funnel Integration"],
        },
        {
          icon: "video",
          title: "Social Media & Video Production",
          description:
            "Produksi konten visual dan video end-to-end (konsep, copywriting, shooting, editing) yang disesuaikan dengan karakter Instagram, TikTok, dan Marketplace.",
          deliverables: ["Content Calendar & SEO Copy", "Canva Visual Design", "CapCut Short-Form Video"],
        },
        {
          icon: "chart",
          title: "Data Analysis & Business Strategy",
          description:
            "Mengolah data performa kampanye dan riset tren pasar menjadi rekomendasi optimasi yang konkret untuk pertumbuhan bisnis.",
          deliverables: ["Campaign Insight & Audit", "Market Trend Research", "Growth Workflow Alignment"],
        },
      ],
    },
    contact: {
      eyebrow: "Let's Connect",
      title: "Siap Berdiskusi tentang Peran atau Proyek Anda?",
      subtitle:
        "Baik untuk kebutuhan rekrutmen tim full-time maupun kolaborasi proyek digital marketing & pembuatan sistem web, jangan ragu untuk menghubungi saya.",
      emailLabel: "Email Langsung",
      copyEmail: "Salin Email",
      copied: "Tersalin!",
      whatsappLabel: "WhatsApp / Telepon",
      whatsappAction: "Chat via WhatsApp",
      linkedinLabel: "LinkedIn",
      linkedinAction: "Lihat Profil LinkedIn",
      locationLabel: "Domisili",
      footerNote: "Dibangun dengan Next.js & Tailwind CSS.",
    },
  },
  en: {
    nav: {
      about: "About",
      metrics: "Impact",
      projects: "Projects",
      experience: "Experience",
      services: "Services",
      contact: "Contact",
      status: "Open for Work & Projects",
    },
    hero: {
      eyebrow: "Digital Marketing × Data Analytics × AI System Builder",
      headlinePrefix: "Connecting ",
      headlineHighlight: "Content Strategy & Meta Ads",
      headlineSuffix: " with AI-Built Web Systems.",
      summary:
        "I'm Fatih Muhammad Ridwansyah — a digital marketing professional since 2024 who doesn't just run ads and produce content, but also builds conversion landing pages and operational LMS systems using AI tools (Antigravity & Claude Code) to drive measurable results.",
      ctaPrimary: "Explore Case Studies",
      ctaSecondary: "Hire / Collaborate",
      toolsLabel: "Core Stack & Tools",
    },
    metrics: {
      eyebrow: "Verified Impact",
      title: "Measurable Results in Production",
      subtitle:
        "Real numbers from live digital systems built and social media campaigns managed.",
      items: [
        {
          value: "200+",
          label: "Program Registrants on ALC",
          sublabel: "Live LMS at alc.asabisa.co.id built with AI tools",
          badge: "Web & LMS System",
          accent: "cyan",
        },
        {
          value: "24,429",
          label: "Instagram Views",
          sublabel: "AsaBisa Instagram Insights over the last 30 days",
          badge: "Reach & Awareness",
          accent: "indigo",
        },
        {
          value: "391",
          label: "Content Interactions",
          sublabel: "Organic & promotional engagement (last 30 days)",
          badge: "Content Engagement",
          accent: "violet",
        },
        {
          value: "318",
          label: "Profile Activities",
          sublabel: "Targeted profile visits & actions (last 30 days)",
          badge: "Profile Conversion",
          accent: "emerald",
        },
      ],
    },
    projects: {
      eyebrow: "Featured Case Studies",
      title: "Projects & Systems Built",
      subtitle:
        "Where digital marketing execution, funnel optimization, and AI-assisted web engineering meet.",
      visitLive: "Visit Live Site",
      items: [
        {
          id: "alc-lms",
          title: "ALC — AsaBisa Learning Center (LMS System)",
          category: "AI-Assisted Web System • Production",
          impact: "200+ Active Registrants",
          description:
            "An online education registration and management LMS for AsaBisa. Designed from system workflow to production deployment using Antigravity and Claude Code.",
          highlights: [
            "Captured over 200 program registrants through a structured online workflow.",
            "Directly integrated with paid ad campaigns and promotional landing pages.",
            "Actively used in daily company operations to manage education programs.",
          ],
          stack: ["Antigravity", "Claude Code", "LMS Workflow", "Conversion Funnel"],
          liveUrl: "https://alc.asabisa.co.id",
          featured: true,
        },
        {
          id: "asabisa-lp",
          title: "AsaBisa Education Program Landing Page",
          category: "Conversion Landing Page • Growth",
          impact: "Connected to Ads & ALC Funnel",
          description:
            "A promotional landing page engineered as the conversion bridge between Meta Ads campaigns and participant registration in the ALC system.",
          highlights: [
            "Persuasive copywriting aligned tightly with Meta Ads creative messaging.",
            "Conversion-focused layout built to maximize qualified participant leads.",
          ],
          stack: ["Antigravity", "Copywriting", "Meta Ads Funnel", "UI/UX"],
        },
        {
          id: "asabisa-social",
          title: "AsaBisa Social Media & Meta Ads Engine",
          category: "Digital Marketing • Performance",
          impact: "24,429 Views / 30 Days",
          description:
            "End-to-end management of content strategy, visual design, video production (planning, shooting, editing), and Meta Ads campaigns to grow brand reach and conversion.",
          highlights: [
            "Generated 24,429 views, 391 interactions, and 318 profile activities in 30 days.",
            "Aligned organic content calendars with paid Meta Ads campaign objectives.",
          ],
          stack: ["Meta Ads", "Canva", "CapCut", "Copywriting", "Analytics"],
        },
        {
          id: "indosat-data",
          title: "Data-Driven Campaign Optimization — Indosat",
          category: "Data Monetization • Telecom",
          impact: "8-Month Data Internship",
          description:
            "Tailored campaign strategies based on client briefs at Indosat Ooredoo Hutchison, ensuring accurate audience targeting, content optimization, and efficient budget allocation.",
          highlights: [
            "Analyzed campaign performance metrics to produce actionable insights for subsequent cycles.",
            "Collaborated with creative and media teams on data-backed industry strategies.",
          ],
          stack: ["Campaign Analytics", "Audience Targeting", "Budget Allocation", "Reporting"],
        },
      ],
    },
    experience: {
      eyebrow: "Career & Academic Track",
      title: "Experience & Background",
      subtitle:
        "Cross-industry experience spanning tax & accounting consulting, telecom, e-commerce, and B2B tech.",
      tabWork: "Work Experience",
      tabEducation: "Education & Leadership",
      workItems: [
        {
          role: "Digital Marketing & Web Development",
          company: "AsaBisa Tax & Accounting Services",
          location: "Depok",
          period: "Mar 2026 – Present",
          type: "fulltime",
          bullets: [
            "Craft informative, persuasive copywriting aligned with brand communication strategy across social platforms.",
            "Design visual assets and produce end-to-end video content (planning, shooting, and editing).",
            "Plan, execute, and monitor Meta Ads campaigns to boost reach, engagement, and marketing targets.",
            "Build education landing pages and the ALC (AsaBisa Learning Center) LMS using AI tools (Antigravity & Claude Code).",
            "Connect marketing activities with digital systems (ads, landing page, registration) into one integrated conversion flow.",
          ],
        },
        {
          role: "Digital Marketing Intern",
          company: "AsaBisa Mitra Consulting",
          location: "Depok",
          period: "Dec 2025 – Feb 2026",
          type: "intern",
          bullets: [
            "Developed copywriting and content calendars across multiple social media platforms.",
            "Designed promotional visuals and produced video content from concept through editing.",
            "Planned, launched, and monitored Meta Ads campaigns to drive reach and engagement.",
          ],
        },
        {
          role: "Data Monetization Intern",
          company: "Indosat Ooredoo Hutchison",
          location: "Jakarta",
          period: "Feb – Sep 2025",
          type: "intern",
          bullets: [
            "Adapted campaign strategies from client briefs, optimizing audience targeting, content, and budget allocation.",
            "Analyzed campaign performance data with analytics tools to generate insights for future iterations.",
            "Partnered with creative and media teams to execute data-driven strategies aligned with industry trends.",
          ],
        },
        {
          role: "Content Creator Freelance",
          company: "BRAND'S",
          location: "Tangerang",
          period: "Jan – May 2025",
          type: "freelance",
          bullets: [
            "Developed creative content concepts for e-commerce marketing backed by consumer trend research.",
            "Produced platform-optimized video content (Instagram, TikTok, Marketplace) to support product sales.",
          ],
        },
        {
          role: "Digital Marketing Intern",
          company: "DCConnect Global",
          location: "Jakarta",
          period: "Jul – Oct 2024",
          type: "intern",
          bullets: [
            "Wrote and managed SEO-optimized digital content to improve brand visibility and engagement.",
            "Managed multi-platform content calendars and conducted data mining for market trend analysis.",
          ],
        },
      ],
      education: {
        degree: "Bachelor of Sharia Business & Management",
        school: "Institut Agama Islam Tazkia – Bogor, West Java",
        period: "2021 – 2025",
        gpa: "GPA 3.61",
        scholarship: "Bogor Regency Regional Envoy Scholarship Recipient (2021)",
        earlier: [
          { school: "SMAIT Daarul Qur'an Mulia – Gunung Sindur, Bogor", period: "2019 – 2021" },
          { school: "SMPQU Assalaam – Gunung Putri, Bogor", period: "2017 – 2019" },
        ],
      },
      organizations: {
        title: "Organizational Leadership",
        items: [
          {
            role: "Staff, Sharia Business Management Student Association",
            org: "Institut Agama Islam Tazkia",
            period: "2022 – 2023",
          },
          {
            role: "Chief Organizer, \"HIMMAH OLIMPIADE\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
          {
            role: "Vice Chief Organizer, \"BIG SEMINAR\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
          {
            role: "Event Staff, \"DINAR\"",
            org: "Institut Agama Islam Tazkia",
            period: "2022",
          },
        ],
      },
    },
    services: {
      eyebrow: "Capabilities & Services",
      title: "How I Can Help Your Team or Business",
      subtitle:
        "Available for full-time roles (Digital Marketing, Ads, Business Dev) as well as integrated freelance projects.",
      items: [
        {
          icon: "megaphone",
          title: "Meta Ads & Performance Funnel",
          description:
            "Planning, executing, and monitoring Meta Ads campaigns directly connected to landing pages and conversion tracking.",
          deliverables: ["Audience & Budget Strategy", "Ad Copy & Creative Testing", "Performance Reporting"],
        },
        {
          icon: "code",
          title: "AI-Assisted Landing Pages & Web Systems",
          description:
            "Rapidly building high-converting promotional websites and operational web systems such as LMS platforms using AI workflows.",
          deliverables: ["Conversion Landing Page", "Custom LMS / Registration System", "Funnel Integration"],
        },
        {
          icon: "video",
          title: "Social Media & Video Production",
          description:
            "End-to-end visual and video content production (concept, copywriting, shooting, editing) tailored for Instagram, TikTok, and Marketplaces.",
          deliverables: ["Content Calendar & SEO Copy", "Canva Visual Design", "CapCut Short-Form Video"],
        },
        {
          icon: "chart",
          title: "Data Analysis & Business Strategy",
          description:
            "Translating campaign performance data and market trend research into actionable optimization recommendations for business growth.",
          deliverables: ["Campaign Insight & Audit", "Market Trend Research", "Growth Workflow Alignment"],
        },
      ],
    },
    contact: {
      eyebrow: "Let's Connect",
      title: "Ready to Discuss Your Role or Project?",
      subtitle:
        "Whether you're hiring for a full-time marketing & growth role or looking for a partner to build your ads funnel and web system, feel free to reach out.",
      emailLabel: "Direct Email",
      copyEmail: "Copy Email",
      copied: "Copied!",
      whatsappLabel: "WhatsApp / Phone",
      whatsappAction: "Chat on WhatsApp",
      linkedinLabel: "LinkedIn",
      linkedinAction: "View LinkedIn Profile",
      locationLabel: "Based in",
      footerNote: "Built with Next.js & Tailwind CSS.",
    },
  },
};
