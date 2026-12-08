import { ComplaintStatus } from "./types";

export const BRAND_COLORS = {
  primaryNavy: "#173B67",
  primaryBlue: "#245A91",
  skyBlue: "#EAF3FB",
  accentGold: "#F2C230",
  white: "#FFFFFF",
  lightGray: "#F4F6F8",
  textDark: "#263445",
  success: "#21865B",
  warning: "#D98B16",
  danger: "#C43D3D",
} as const;

export const ALL_COMPLAINT_STATUSES: ComplaintStatus[] = [
  "Menunggu",
  "Verifikasi",
  "Koordinasi",
  "Disposisi",
  "Proses",
  "Tindak Lanjut",
  "Validasi",
  "Selesai",
  "Perlu Dilengkapi",
  "Duplikat",
  "Ditolak",
];

export const STATUS_META: Record<
  ComplaintStatus,
  { label: string; colorClass: string; bgClass: string; borderClass: string; stepIndex: number }
> = {
  Draf: {
    label: "Draf",
    colorClass: "text-slate-700",
    bgClass: "bg-slate-100",
    borderClass: "border-slate-300",
    stepIndex: 0,
  },
  Menunggu: {
    label: "Menunggu",
    colorClass: "text-[#9A6008]",
    bgClass: "bg-amber-50",
    borderClass: "border-amber-300",
    stepIndex: 1,
  },
  Verifikasi: {
    label: "Verifikasi",
    colorClass: "text-[#245A91]",
    bgClass: "bg-[#EAF3FB]",
    borderClass: "border-blue-300",
    stepIndex: 1,
  },
  Koordinasi: {
    label: "Koordinasi",
    colorClass: "text-[#245A91]",
    bgClass: "bg-sky-50",
    borderClass: "border-sky-300",
    stepIndex: 2,
  },
  Disposisi: {
    label: "Disposisi",
    colorClass: "text-indigo-800",
    bgClass: "bg-indigo-50",
    borderClass: "border-indigo-300",
    stepIndex: 2,
  },
  Proses: {
    label: "Proses",
    colorClass: "text-[#173B67]",
    bgClass: "bg-blue-50",
    borderClass: "border-blue-300",
    stepIndex: 3,
  },
  "Tindak Lanjut": {
    label: "Tindak Lanjut",
    colorClass: "text-[#9A6008]",
    bgClass: "bg-amber-50",
    borderClass: "border-amber-300",
    stepIndex: 3,
  },
  Validasi: {
    label: "Validasi",
    colorClass: "text-teal-800",
    bgClass: "bg-teal-50",
    borderClass: "border-teal-300",
    stepIndex: 4,
  },
  Selesai: {
    label: "Selesai",
    colorClass: "text-[#156242]",
    bgClass: "bg-emerald-50",
    borderClass: "border-emerald-300",
    stepIndex: 4,
  },
  "Perlu Dilengkapi": {
    label: "Perlu Dilengkapi",
    colorClass: "text-[#9A6008]",
    bgClass: "bg-orange-50",
    borderClass: "border-orange-300",
    stepIndex: 1,
  },
  Duplikat: {
    label: "Duplikat",
    colorClass: "text-slate-700",
    bgClass: "bg-slate-100",
    borderClass: "border-slate-300",
    stepIndex: 4,
  },
  Ditolak: {
    label: "Ditolak",
    colorClass: "text-[#A32B2B]",
    bgClass: "bg-red-50",
    borderClass: "border-red-300",
    stepIndex: 4,
  },
};

export interface KanalDetailSpec {
  slug: string;
  categoryId: string;
  badge: string;
  slaTag: string;
  title: string;
  shortTitle: string;
  summary: string;
  ctaLabel: string;
  iconName:
    | "parking"
    | "ticket"
    | "signpost"
    | "traffic"
    | "bus"
    | "cones";
  examples: string[];
  evidenceRequirements: string[];
  safetyOrPrivacyNote?: string;
  workflowTitle: string;
  workflowSteps: Array<{
    stage: string;
    title: string;
    description: string;
  }>;
}

export const KANAL_GUIDES: KanalDetailSpec[] = [
  {
    slug: "parkir-liar",
    categoryId: "cat-parkir-liar",
    badge: "Kanal Pengendalian Parkir",
    slaTag: "Target Respons Awal < 2 Jam",
    title: "Parkir Liar & Bahu Jalan",
    shortTitle: "Parkir Liar & Bahu Jalan",
    summary:
      "Penanganan kendaraan roda dua maupun roda empat yang parkir di zona larangan, trotoar pejalan kaki, akses keluar-masuk fasilitas umum, atau bahu jalan hingga menghambat arus lalu lintas di Bandar Lampung.",
    ctaLabel: "Laporkan Parkir Liar",
    iconName: "parking",
    examples: [
      "Kendaraan parkir di bawah rambu dilarang parkir / berhenti (misal ruas Jl. Radin Intan atau Jl. Kartini).",
      "Parkir berlapis di bahu jalan depan pertokoan/pasar yang menyempitkan lajur kendaraan.",
      "Kendaraan yang menutup trotoar pejalan kaki, jalur disabilitas, atau akses masuk sekolah/rumah sakit.",
    ],
    evidenceRequirements: [
      "Minimal 1 foto kondisi kendaraan dan situasi jalan/rambu di sekitarnya (maksimal 5 foto).",
      "Titik lokasi pin peta atau nama jalan dan patokan gedung terdekat (contoh: depan Bank/Pasar).",
      "Waktu kejadian agar tim patroli mengetahui jam rawan penumpukan kendaraan.",
    ],
    workflowTitle: "Alur Penanganan Parkir Liar Dishub",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Kirim Laporan",
        description: "Warga masuk akun, unggah foto bukti, dan tandai lokasi.",
      },
      {
        stage: "TAHAP 2",
        title: "Verifikasi Admin",
        description: "Super Admin memeriksa kejelasan foto, kategori, dan lokasi.",
      },
      {
        stage: "TAHAP 3",
        title: "Disposisi Patroli",
        description: "Laporan diteruskan ke Regu Patroli Parkir wilayah terkait.",
      },
      {
        stage: "TAHAP 4",
        title: "Penertiban Lapangan",
        description: "Tim menertibkan lokasi, imbauan, atau penderekan sesuai aturan.",
      },
      {
        stage: "TAHAP 5",
        title: "Validasi & Selesai",
        description: "Bukti foto lapangan diunggah dan warga dapat memberi penilaian.",
      },
    ],
  },
  {
    slug: "pungutan-jukir",
    categoryId: "cat-jukir",
    badge: "Kanal Pengawasan Juru Parkir",
    slaTag: "Prioritas Penertiban Tarif",
    title: "Pungutan & Juru Parkir",
    shortTitle: "Pungutan & Juru Parkir",
    summary:
      "Laporkan penarikan tarif parkir melebihi ketentuan resmi Pemerintah Kota Bandar Lampung, ketiadaan karcis resmi, atau praktik juru parkir tidak berizin.",
    ctaLabel: "Laporkan Pungutan / Jukir",
    iconName: "ticket",
    examples: [
      "Penarikan tarif parkir di atas ketentuan resmi tanpa dasar karcis yang sah.",
      "Juru parkir tidak mengenakan rompi/atribut resmi atau kartu identitas petugas parkir Dishub.",
      "Pungutan parkir di lokasi yang seharusnya bebas parkir atau tidak termasuk titik parkir resmi.",
    ],
    evidenceRequirements: [
      "Foto karcis yang diberikan (jika ada) atau kondisi titik lokasi tempat pungutan terjadi.",
      "Sebutkan nominal yang diminta, jenis kendaraan, dan waktu kejadian pada uraian laporan.",
      "Tersedia opsi Laporan Privat agar identitas pelapor terlindungi dari tampilan publik.",
    ],
    safetyOrPrivacyNote:
      "Identitas pelapor dapat disembunyikan dari publik melalui opsi Laporan Privat.",
    workflowTitle: "Alur Penanganan Pungutan & Juru Parkir",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Laporan Masuk",
        description: "Warga mengisi detail tarif, lokasi, dan foto bukti (opsi privat tersedia).",
      },
      {
        stage: "TAHAP 2",
        title: "Cek Titik Parkir",
        description: "Admin memverifikasi apakah lokasi merupakan titik parkir resmi Dishub.",
      },
      {
        stage: "TAHAP 3",
        title: "Disposisi Wasdal",
        description: "Tim Pengawasan & Pengendalian ditugaskan ke lokasi.",
      },
      {
        stage: "TAHAP 4",
        title: "Pembinaan / Tindak",
        description: "Peringatan jukir terdaftar atau penertiban jukir tidak berizin.",
      },
      {
        stage: "TAHAP 5",
        title: "Validasi & Selesai",
        description: "Hasil pemeriksaan dicatat dan bukti tindak lanjut dipublikasikan.",
      },
    ],
  },
  {
    slug: "rambu-marka",
    categoryId: "cat-rambu",
    badge: "Kanal Perlengkapan Jalan",
    slaTag: "Survei & Pemeliharaan Teknis",
    title: "Rambu & Marka Jalan",
    shortTitle: "Rambu & Marka Jalan",
    summary:
      "Pelaporan rambu larangan parkir/lalu lintas yang rusak, miring, tertutup dahan pohon, serta marka zona parkir atau zebra cross yang pudar dan perlu pengecatan ulang.",
    ctaLabel: "Laporkan Rambu / Marka",
    iconName: "signpost",
    examples: [
      "Rambu larangan parkir/stop yang bengkok, roboh, atau catnya sudah tidak terbaca.",
      "Marka garis batas parkir atau zebra cross di depan sekolah dan pasar yang sudah pudar.",
      "Rambu petunjuk arah atau peringatan yang terhalang cabang pohon atau reklame.",
    ],
    evidenceRequirements: [
      "Foto jarak dekat kondisi rambu/marka yang rusak serta foto jarak sedang agar posisi di jalan terlihat jelas.",
      "Titik koordinat peta atau patokan simpang/gedung terdekat di ruas jalan Bandar Lampung.",
    ],
    workflowTitle: "Alur Penanganan Rambu & Marka Jalan",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Kirim & Verifikasi",
        description: "Admin memverifikasi lokasi jalan kewenangan Pemkot Bandar Lampung.",
      },
      {
        stage: "TAHAP 2",
        title: "Survei Teknis",
        description: "Tim Perlengkapan Jalan mendata kebutuhan material rambu atau cat marka.",
      },
      {
        stage: "TAHAP 3",
        title: "Perbaikan / Pengecatan",
        description: "Tim teknis melakukan pemasangan ulang rambu atau pengecatan marka.",
      },
      {
        stage: "TAHAP 4",
        title: "Validasi & Selesai",
        description: "Foto sebelum dan sesudah perbaikan dilampirkan pada tiket laporan.",
      },
    ],
  },
  {
    slug: "apill",
    categoryId: "cat-apill",
    badge: "Respons Cepat Keselamatan Simpang",
    slaTag: "Prioritas Keselamatan Simpang",
    title: "Lampu Lalu Lintas (APILL)",
    shortTitle: "Lampu Lalu Lintas (APILL)",
    summary:
      "Pengaduan gangguan Alat Pemberi Isyarat Lalu Lintas (APILL) padam total, berkedip tidak normal, lampu pecah, atau durasi siklus lampu yang memicu antrean panjang di simpang jalan.",
    ctaLabel: "Laporkan Gangguan APILL",
    iconName: "traffic",
    examples: [
      "Lampu lalu lintas simpang padam total atau hanya berkedip kuning terus-menerus di jam sibuk.",
      "Salah satu warna lampu (merah/kuning/hijau) mati atau tertutup kaca pecah.",
      "Durasi lampu hijau terlalu singkat di salah satu arah simpang sehingga memicu antrean.",
    ],
    evidenceRequirements: [
      "Lampirkan foto tiang/lampu APILL yang mengalami gangguan dan sebutkan nama simpang (contoh: Simpang Tugu Adipura atau Simpang Kemiling).",
      "Catat waktu gangguan teramati dan arah arus kendaraan yang terdampak.",
    ],
    safetyOrPrivacyNote:
      "Catatan Keselamatan: Ambil foto dari trotoar yang aman. Jika terjadi kecelakaan lalu lintas mendesak di simpang, segera hubungi layanan darurat 112.",
    workflowTitle: "Alur Penanganan Teknisi APILL",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Laporan Masuk",
        description: "Warga melaporkan nama simpang, waktu, dan foto kondisi lampu.",
      },
      {
        stage: "TAHAP 2",
        title: "Disposisi Teknisi",
        description: "Admin memprioritaskan laporan ke Tim Teknisi APILL Dishub.",
      },
      {
        stage: "TAHAP 3",
        title: "Perbaikan Panel",
        description: "Teknisi mengecek panel kontrol, kabel, atau modul LED simpang.",
      },
      {
        stage: "TAHAP 4",
        title: "Uji Nyala & Selesai",
        description: "Lampu kembali normal dan bukti perbaikan diunggah ke tiket.",
      },
    ],
  },
  {
    slug: "angkutan-terminal",
    categoryId: "cat-angkutan",
    badge: "Kanal Angkutan & Terminal",
    slaTag: "Penertiban Trayek & Halte",
    title: "Angkutan & Area Terminal",
    shortTitle: "Angkutan & Area Terminal",
    summary:
      "Laporan angkutan umum yang mengetem sembarangan di luar halte/zona resmi, menghambat pintu masuk simpang, atau kendala ketertiban lalu lintas di sekitar terminal kota.",
    ctaLabel: "Laporkan Angkutan / Terminal",
    iconName: "bus",
    examples: [
      "Angkutan kota/bus yang berhenti mengetem di tikungan atau mulut simpang (misal area Rajabasa atau Tanjung Karang).",
      "Penurunan penumpang di tengah badan jalan atau area terlarang berhenti.",
      "Gangguan ketertiban lalu lintas dan parkir kendaraan di sekitar akses terminal kota.",
    ],
    evidenceRequirements: [
      "Foto kendaraan angkutan atau kondisi antrean di sekitar halte/terminal.",
      "Lokasi jalan/terminal, waktu kejadian, dan trayek/arah kendaraan jika terlihat.",
    ],
    workflowTitle: "Alur Penanganan Angkutan & Terminal",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Kirim Laporan",
        description: "Warga melampirkan foto dan titik lokasi kejadian.",
      },
      {
        stage: "TAHAP 2",
        title: "Verifikasi & Disposisi",
        description: "Admin meneruskan ke petugas terminal atau tim patroli angkutan.",
      },
      {
        stage: "TAHAP 3",
        title: "Penertiban Titik Henti",
        description: "Tim menertibkan titik mengetem dan mengarahkan ke zona resmi.",
      },
      {
        stage: "TAHAP 4",
        title: "Validasi & Selesai",
        description: "Bukti penertiban diunggah dan status tiket diperbarui.",
      },
    ],
  },
  {
    slug: "rekayasa-fasilitas",
    categoryId: "cat-rekayasa",
    badge: "Kanal Manajemen & Rekayasa Lalu Lintas",
    slaTag: "Kajian & Penataan Arus",
    title: "Rekayasa & Fasilitas Jalan",
    shortTitle: "Rekayasa & Fasilitas Jalan",
    summary:
      "Usulan penataan kantong parkir resmi, perbaikan pembatas jalan (road barrier/traffic cone), penanganan titik kemacetan berulang, serta kelengkapan keselamatan jalan kewenangan Dishub.",
    ctaLabel: "Sampaikan Usulan / Laporan",
    iconName: "cones",
    examples: [
      "Kemacetan berulang pada jam sibuk sekolah/kerja akibat persimpangan atau putar balik (u-turn).",
      "Pembatas jalan (road barrier) atau traffic cone yang bergeser, pecah, atau membahayakan pengendara.",
      "Usulan penataan kantong parkir dan kelengkapan keselamatan di kawasan komersial atau sekolah.",
    ],
    evidenceRequirements: [
      "Foto kondisi ruas jalan, pembatas yang rusak, atau antrean lalu lintas pada jam tertentu.",
      "Cantumkan jam terjadinya kepadatan dan usulan solusi singkat agar memudahkan tim survei.",
    ],
    workflowTitle: "Alur Kajian & Penataan Rekayasa Jalan",
    workflowSteps: [
      {
        stage: "TAHAP 1",
        title: "Kirim Usulan",
        description: "Warga melampirkan foto titik jalan dan jam kepadatan.",
      },
      {
        stage: "TAHAP 2",
        title: "Disposisi Bidang Lalin",
        description: "Admin meneruskan ke Bidang Manajemen & Rekayasa Lalu Lintas.",
      },
      {
        stage: "TAHAP 3",
        title: "Survei & Penataan",
        description: "Tim melakukan survei jam sibuk, penataan barrier, atau kajian arus.",
      },
      {
        stage: "TAHAP 4",
        title: "Validasi & Selesai",
        description: "Hasil penataan/kajian diunggah ke timeline tiket.",
      },
    ],
  },
];

export interface BandarLampungKecamatanCoord {
  name: string;
  shortName: string;
  kelurahanCount: number;
  lat: number;
  lng: number;
  svgX: number;
  svgY: number;
  corridors: string;
}

export const BANDAR_LAMPUNG_KECAMATAN: BandarLampungKecamatanCoord[] = [
  { name: "Tanjung Karang Pusat", shortName: "Tj. Karang Pusat", kelurahanCount: 7, lat: -5.4201, lng: 105.2580, svgX: 235, svgY: 165, corridors: "Jl. Radin Intan, Kartini, Bundaran Adipura" },
  { name: "Kedaton", shortName: "Kedaton", kelurahanCount: 7, lat: -5.3822, lng: 105.2564, svgX: 235, svgY: 95, corridors: "Jl. Teuku Umar, ZA Pagar Alam" },
  { name: "Teluk Betung Selatan", shortName: "Teluk Betung Selatan", kelurahanCount: 6, lat: -5.4485, lng: 105.2652, svgX: 260, svgY: 255, corridors: "Jl. Yos Sudarso, Diponegoro" },
  { name: "Rajabasa", shortName: "Rajabasa", kelurahanCount: 7, lat: -5.3626, lng: 105.2421, svgX: 195, svgY: 55, corridors: "Area Terminal Rajabasa & Kampus" },
  { name: "Sukarame", shortName: "Sukarame", kelurahanCount: 6, lat: -5.3887, lng: 105.2918, svgX: 330, svgY: 105, corridors: "Jl. Ryacudu, Endro Suratmin" },
  { name: "Kemiling", shortName: "Kemiling", kelurahanCount: 9, lat: -5.3941, lng: 105.2112, svgX: 115, svgY: 115, corridors: "Jl. Imam Bonjol, Pramuka" },
  { name: "Enggal", shortName: "Enggal", kelurahanCount: 6, lat: -5.4248, lng: 105.2689, svgX: 270, svgY: 185, corridors: "Jl. Jend. Sudirman, Pahoman" },
  { name: "Tanjung Karang Timur", shortName: "Tj. Karang Timur", kelurahanCount: 5, lat: -5.4092, lng: 105.2768, svgX: 295, svgY: 150, corridors: "Jl. Hayam Wuruk, P. Antasari" },
  { name: "Tanjung Karang Barat", shortName: "Tj. Karang Barat", kelurahanCount: 7, lat: -5.4143, lng: 105.2351, svgX: 165, svgY: 155, corridors: "Jl. Cut Nyak Dien, Imam Bonjol" },
  { name: "Langkapura", shortName: "Langkapura", kelurahanCount: 5, lat: -5.3974, lng: 105.2298, svgX: 155, svgY: 120, corridors: "Jl. Purnawirawan, Jl. Swadaya" },
  { name: "Labuhan Ratu", shortName: "Labuhan Ratu", kelurahanCount: 6, lat: -5.3748, lng: 105.2528, svgX: 220, svgY: 75, corridors: "Jl. Sultan Agung, ZA Pagar Alam" },
  { name: "Way Halim", shortName: "Way Halim", kelurahanCount: 6, lat: -5.3928, lng: 105.2749, svgX: 290, svgY: 115, corridors: "Jl. Kimaja, Arif Rahman Hakim" },
  { name: "Tanjung Senang", shortName: "Tanjung Senang", kelurahanCount: 5, lat: -5.3672, lng: 105.2794, svgX: 310, svgY: 65, corridors: "Jl. Ratu Dibalau, Untung Suropati" },
  { name: "Sukabumi", shortName: "Sukabumi", kelurahanCount: 7, lat: -5.4167, lng: 105.3119, svgX: 375, svgY: 165, corridors: "Jl. Pulau Tegal, Soekarno Hatta" },
  { name: "Kedamaian", shortName: "Kedamaian", kelurahanCount: 7, lat: -5.4176, lng: 105.2844, svgX: 320, svgY: 175, corridors: "Jl. P. Antasari, Ridwan Rais" },
  { name: "Bumi Waras", shortName: "Bumi Waras", kelurahanCount: 5, lat: -5.4441, lng: 105.2812, svgX: 315, svgY: 235, corridors: "Jl. Ikan Hiu, Gatot Subroto" },
  { name: "Teluk Betung Utara", shortName: "Teluk Betung Utara", kelurahanCount: 6, lat: -5.4352, lng: 105.2571, svgX: 235, svgY: 215, corridors: "Jl. Wolter Monginsidi, Cut Mutia" },
  { name: "Teluk Betung Barat", shortName: "Teluk Betung Barat", kelurahanCount: 5, lat: -5.4492, lng: 105.2361, svgX: 165, svgY: 245, corridors: "Jl. RE Martadinata, Bakung" },
  { name: "Teluk Betung Timur", shortName: "Teluk Betung Timur", kelurahanCount: 6, lat: -5.4684, lng: 105.2412, svgX: 185, svgY: 295, corridors: "Jl. Soekarno Hatta, Lempasing" },
  { name: "Panjang", shortName: "Panjang", kelurahanCount: 8, lat: -5.4671, lng: 105.3189, svgX: 390, svgY: 280, corridors: "Jl. Yos Sudarso, Area Pelabuhan" },
];

export const BANDAR_LAMPUNG_LANDMARKS = [
  { label: "Jl. Radin Intan / Bundaran Adipura", kecamatan: "Tanjung Karang Pusat", lat: -5.4201, lng: 105.2580 },
  { label: "Pasar Tengah & Jl. Kartini", kecamatan: "Tanjung Karang Pusat", lat: -5.4174, lng: 105.2598 },
  { label: "Simpang Jl. Teuku Umar / Mall Boemi Kedaton", kecamatan: "Kedaton", lat: -5.3822, lng: 105.2564 },
  { label: "Terminal Induk Rajabasa", kecamatan: "Rajabasa", lat: -5.3626, lng: 105.2421 },
  { label: "Simpang Jl. Ryacudu / Korpri", kecamatan: "Sukarame", lat: -5.3887, lng: 105.2918 },
  { label: "Simpang Jl. Yos Sudarso / Teluk Betung", kecamatan: "Teluk Betung Selatan", lat: -5.4485, lng: 105.2652 },
  { label: "Simpang Kemiling / Jl. Imam Bonjol", kecamatan: "Kemiling", lat: -5.3941, lng: 105.2112 },
  { label: "Area Pelabuhan Panjang", kecamatan: "Panjang", lat: -5.4671, lng: 105.3189 },
];

