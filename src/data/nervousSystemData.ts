export interface NeuronPartInfo {
  id: 'dendrit' | 'badan_sel' | 'akson' | 'mielin' | 'nodus_ranvier' | 'sinapsis';
  name: string;
  latinName: string;
  color: string;
  shortRole: string;
  description: string;
  analogy: string;
  keyFact: string;
}

export const NEURON_PARTS: NeuronPartInfo[] = [
  {
    id: 'dendrit',
    name: 'Dendrit',
    latinName: 'Dendrite',
    color: '#6C5CE7',
    shortRole: 'Penerima impuls awal',
    description:
      'Penjuluran pendek dan bercabang-cabang dari badan sel yang berfungsi menerima rangsangan (impuls listrik) dari sel reseptor atau neuron sebelumnya, lalu meneruskannya menuju badan sel.',
    analogy: 'Antena penerima sinyal di ujung menara komunikasi.',
    keyFact: 'Satu neuron dapat memiliki ribuan cabang dendrit untuk menangkap sinyal dari banyak sumber sekaligus.',
  },
  {
    id: 'badan_sel',
    name: 'Badan Sel (Soma)',
    latinName: 'Perikaryon',
    color: '#0984E3',
    shortRole: 'Pusat pengolahan & metabolisme',
    description:
      'Bagian terbesar sel saraf yang mengandung inti sel (nukleus) dan sitoplasma (neuroplasma). Berfungsi mengintegrasikan impuls yang masuk dari dendrit serta menjaga kelangsungan hidup sel.',
    analogy: 'Prosesor utama (CPU) yang mengolah semua data masuk.',
    keyFact: 'Di dalamnya terdapat badan Nissl yang kaya RNA untuk menyintesis protein neurotransmiter.',
  },
  {
    id: 'akson',
    name: 'Akson (Neurit)',
    latinName: 'Axon',
    color: '#00CEC9',
    shortRole: 'Penghantar impuls menjauhi badan sel',
    description:
      'Serabut saraf tunggal yang panjang dan tipis untuk menghantarkan impuls listrik dari badan sel menuju ujung terminal akson agar dapat diteruskan ke neuron lain, otot, atau kelenjar.',
    analogy: 'Kabel serat optik utama yang menyalurkan sinyal jarak jauh.',
    keyFact: 'Akson terpanjang pada tubuh manusia membentang dari pangkal tulang belakang hingga ujung jari kaki (lebih dari 1 meter).',
  },
  {
    id: 'mielin',
    name: 'Selubung Mielin',
    latinName: 'Myelin Sheath',
    color: '#FDCB6E',
    shortRole: 'Pelindung & mempercepat hantaran',
    description:
      'Lapisan lemak (lipoprotein) berwarna putih yang membungkus segmen-segmen akson dan dibentuk oleh sel Schwann di saraf tepi. Berfungsi sebagai isolator listrik agar impuls tidak bocor.',
    analogy: 'Lapisan karet isolator pada kabel listrik bertegangan tinggi.',
    keyFact: 'Akson bermielin menghantarkan impuls hingga 100 meter per detik, jauh lebih cepat dibanding akson tanpa mielin.',
  },
  {
    id: 'nodus_ranvier',
    name: 'Nodus Ranvier',
    latinName: 'Node of Ranvier',
    color: '#E17055',
    shortRole: 'Titik loncatan impuls (konduksi saltatori)',
    description:
      'Celah sempit di antara dua selubung mielin yang membiarkan membran akson terbuka. Di sinilah ion natrium dan kalium bertukar sehingga impuls dapat melompat cepat dari satu nodus ke nodus berikutnya.',
    analogy: 'Batu pijakan di sungai yang membuat langkah penyeberang jauh lebih cepat.',
    keyFact: 'Mekanisme lompatan impuls ini disebut konduksi saltatori dan sangat menghemat energi sel saraf.',
  },
  {
    id: 'sinapsis',
    name: 'Sinapsis (Terminal Akson)',
    latinName: 'Synapse',
    color: '#6C5CE7',
    shortRole: 'Penghubung antarneuron via neurotransmiter',
    description:
      'Celah mikroskopis antara ujung terminal akson (prasinaps) dengan dendrit neuron berikutnya atau sel efektor (pascasinaps). Sinyal listrik diubah sementara menjadi sinyal kimia bernama neurotransmiter.',
    analogy: 'Kurir perahu feri yang membawa paket pesan melintasi sungai kecil.',
    keyFact: 'Contoh neurotransmiter penting adalah asetilkolin (untuk kontraksi otot) dan dopamin (untuk motivasi & koordinasi).',
  },
];

export interface NeuronTypeInfo {
  name: string;
  alias: string;
  direction: string;
  description: string;
  accentColor: string;
}

export const NEURON_TYPES: NeuronTypeInfo[] = [
  {
    name: 'Neuron Sensorik',
    alias: 'Aferen',
    direction: 'Reseptor → Saraf Pusat',
    description: 'Menghantarkan impuls dari alat indra (kulit, mata, telinga) menuju otak atau sumsum tulang belakang.',
    accentColor: '#0984E3',
  },
  {
    name: 'Interneuron',
    alias: 'Konektor / Asosiasi',
    direction: 'Sensorik → Motorik',
    description: 'Berada di dalam sistem saraf pusat; menghubungkan neuron sensorik dan motorik serta memproses informasi.',
    accentColor: '#6C5CE7',
  },
  {
    name: 'Neuron Motorik',
    alias: 'Eferen',
    direction: 'Saraf Pusat → Efektor',
    description: 'Membawa perintah dari otak atau sumsum tulang belakang menuju otot atau kelenjar (efektor) untuk merespons.',
    accentColor: '#00CEC9',
  },
];

export interface FlipCardData {
  id: string;
  category: 'pusat' | 'tepi';
  title: string;
  subtitle: string;
  accentHex: string;
  darkTextOnAccent?: boolean;
  summary: string;
  functions: string[];
  example: string;
}

export const CENTRAL_NERVOUS_CARDS: FlipCardData[] = [
  {
    id: 'serebrum',
    category: 'pusat',
    title: 'Otak Besar',
    subtitle: 'Serebrum',
    accentHex: '#6C5CE7',
    summary: 'Pusat pengendali kesadaran, pikiran, memori, dan seluruh gerak sadar.',
    functions: [
      'Lobus Frontal: Berpikir kritis, merencanakan, bicara, dan gerak sadar.',
      'Lobus Parietal: Mengolah rasa sentuhan, suhu, tekanan, dan nyeri.',
      'Lobus Oksipital: Pusat penglihatan dan interpretasi warna/bentuk.',
      'Lobus Temporal: Pusat pendengaran, bahasa, dan penyimpanan memori.',
    ],
    example: 'Membaca soal ujian lalu memilih jawaban secara sadar.',
  },
  {
    id: 'serebelum',
    category: 'pusat',
    title: 'Otak Kecil',
    subtitle: 'Serebelum',
    accentHex: '#0984E3',
    summary: 'Pusat koordinasi kerja otot, keseimbangan tubuh, dan postur.',
    functions: [
      'Menyelaraskan gerakan halus dan presisi otot rangka.',
      'Menjaga keseimbangan tubuh saat berjalan, berlari, atau bersepeda.',
      'Mengatur tonus otot dan posisi kepala terhadap gravitasi.',
    ],
    example: 'Menjaga tubuh tetap seimbang saat menaiki sepeda atau mengetik cepat.',
  },
  {
    id: 'medula_oblongata',
    category: 'pusat',
    title: 'Sumsum Lanjutan',
    subtitle: 'Medula Oblongata',
    accentHex: '#00CEC9',
    darkTextOnAccent: true,
    summary: 'Pengatur fungsi fisiologis vital yang bekerja otomatis tanpa disadari.',
    functions: [
      'Mengatur kecepatan denyut jantung dan tekanan pembuluh darah.',
      'Mengatur ritme pernapasan bersama pons varolii.',
      'Mengendalikan refleks protektif seperti batuk, bersin, muntah, dan menelan.',
    ],
    example: 'Jantung tetap berdetak teratur dan paru-paru tetap bernapas saat tidur.',
  },
  {
    id: 'medula_spinalis',
    category: 'pusat',
    title: 'Sumsum Tulang Belakang',
    subtitle: 'Medula Spinalis',
    accentHex: '#FDCB6E',
    darkTextOnAccent: true,
    summary: 'Jalur penghubung impuls otak–tubuh sekaligus pusat kendali gerak refleks.',
    functions: [
      'Menghantarkan impuls sensorik dari tubuh ke otak dan motorik dari otak ke tubuh.',
      'Memproses lengkung refleks cepat tanpa harus menunggu perintah otak besar.',
      'Terlindung aman di dalam ruas-ruas tulang belakang (vertebra).',
    ],
    example: 'Kaki langsung tersentak ke atas saat dokter mengetuk tendon lutut.',
  },
];

export const PERIPHERAL_NERVOUS_CARDS: FlipCardData[] = [
  {
    id: 'somatik',
    category: 'tepi',
    title: 'Saraf Somatik',
    subtitle: 'Sistem Saraf Sadar',
    accentHex: '#0984E3',
    summary: 'Mengatur aktivitas otot rangka yang dikendalikan secara sadar.',
    functions: [
      'Terdiri dari 12 pasang saraf kranial (dari otak) dan 31 pasang saraf spinal (dari sumsum tulang belakang).',
      'Menerima informasi sensorik eksternal dan mengirim perintah gerak ke otot rangka.',
      'Aktivitasnya dapat dimulai atau dihentikan sesuai kehendak.',
    ],
    example: 'Mengangkat tangan untuk bertanya di kelas atau menulis catatan.',
  },
  {
    id: 'simpatik',
    category: 'tepi',
    title: 'Saraf Simpatik',
    subtitle: 'Otonom · Mode Siaga (Fight or Flight)',
    accentHex: '#6C5CE7',
    summary: 'Memacu kerja organ vital untuk menghadapi situasi darurat, stres, atau aktivitas fisik intens.',
    functions: [
      'Mempercepat denyut jantung dan melebarkan saluran bronkus paru-paru.',
      'Melebarkan (dilatasi) pupil mata agar lebih banyak cahaya masuk.',
      'Memicu pemecahan glikogen menjadi glukosa dan menghambat kerja pencernaan sementara.',
    ],
    example: 'Jantung berdebar kencang dan napas cepat saat menghadapi presentasi mendadak.',
  },
  {
    id: 'parasimpatik',
    category: 'tepi',
    title: 'Saraf Parasimpatik',
    subtitle: 'Otonom · Mode Tenang (Rest and Digest)',
    accentHex: '#00CEC9',
    darkTextOnAccent: true,
    summary: 'Mengembalikan fungsi tubuh ke kondisi tenang, hemat energi, dan optimal untuk pencernaan.',
    functions: [
      'Memperlambat denyut jantung dan menyempitkan bronkus ke ukuran istirahat.',
      'Mengecilkan (konstriksi) pupil mata dalam cahaya normal.',
      'Merangsang gerak peristaltik lambung, usus, dan sekresi enzim pencernaan.',
    ],
    example: 'Tubuh terasa rileks dan perut mencerna makanan dengan nyaman setelah makan siang.',
  },
];

export interface AutonomicComparison {
  organ: string;
  simpatik: string;
  parasimpatik: string;
}

export const AUTONOMIC_EFFECTS: AutonomicComparison[] = [
  { organ: 'Pupil Mata', simpatik: 'Melebar (Dilatasi)', parasimpatik: 'Mengecil (Konstriksi)' },
  { organ: 'Denyut Jantung', simpatik: 'Dipercepat', parasimpatik: 'Diperlambat' },
  { organ: 'Bronkus Paru-paru', simpatik: 'Melebar (napas lebih dalam)', parasimpatik: 'Menyempit normal' },
  { organ: 'Pencernaan (Lambung)', simpatik: 'Dihambat sementara', parasimpatik: 'Dirangsang aktif' },
  { organ: 'Kelenjar Ludah', simpatik: 'Sekresi berkurang (mulut kering)', parasimpatik: 'Sekresi meningkat' },
];

export interface PathwayStep {
  stepNumber: number;
  nodeTitle: string;
  nodeShort: string;
  role: string;
  detail: string;
  accentHex: string;
}

export interface MovementPathwayData {
  mode: 'sadar' | 'refleks';
  title: string;
  scenario: string;
  controlCenter: string;
  speedNote: string;
  steps: PathwayStep[];
}

export const MOVEMENT_PATHWAYS: Record<'sadar' | 'refleks', MovementPathwayData> = {
  sadar: {
    mode: 'sadar',
    title: 'Mekanisme Gerak Sadar',
    scenario: 'Contoh kasus: Melihat gelas air di meja lalu mengulurkan tangan untuk meminumnya.',
    controlCenter: 'Otak Besar (Serebrum)',
    speedNote: 'Relatif lebih lambat (± 200–400 ms) karena melalui proses pertimbangan di otak besar.',
    steps: [
      {
        stepNumber: 1,
        nodeTitle: 'Reseptor (Alat Indra)',
        nodeShort: 'Reseptor',
        role: 'Menerima rangsangan awal',
        detail: 'Fotoreseptor di retina mata menangkap cahaya dan bayangan gelas air di atas meja, lalu mengubahnya menjadi impuls saraf.',
        accentHex: '#6C5CE7',
      },
      {
        stepNumber: 2,
        nodeTitle: 'Neuron Sensorik (Aferen)',
        nodeShort: 'Sensorik',
        role: 'Menghantar sinyal ke pusat',
        detail: 'Saraf optik membawa impuls sensorik dari mata menuju pusat saraf untuk diterjemahkan.',
        accentHex: '#0984E3',
      },
      {
        stepNumber: 3,
        nodeTitle: 'Otak Besar (Serebrum)',
        nodeShort: 'Otak Besar',
        role: 'Mengolah & memutuskan gerak',
        detail: 'Korteks visual mengenali objek gelas, lalu korteks motorik di lobus frontal memutuskan secara sadar untuk meraih gelas tersebut.',
        accentHex: '#00CEC9',
      },
      {
        stepNumber: 4,
        nodeTitle: 'Neuron Motorik (Eferen)',
        nodeShort: 'Motorik',
        role: 'Membawa perintah ke otot',
        detail: 'Impuls perintah turun melalui sumsum tulang belakang lalu mengalir di sepanjang neuron motorik menuju otot lengan dan jari.',
        accentHex: '#FDCB6E',
      },
      {
        stepNumber: 5,
        nodeTitle: 'Efektor (Otot Rangka)',
        nodeShort: 'Efektor',
        role: 'Melaksanakan tindakan',
        detail: 'Otot lengan dan tangan berkontraksi secara terkoordinasi untuk meraih dan mengangkat gelas air.',
        accentHex: '#059669',
      },
    ],
  },
  refleks: {
    mode: 'refleks',
    title: 'Mekanisme Gerak Refleks',
    scenario: 'Contoh kasus: Jari tidak sengaja menyentuh panci panas dan tangan langsung tertarik seketika.',
    controlCenter: 'Sumsum Tulang Belakang',
    speedNote: 'Sangat cepat (± 30–70 ms) karena memotong jalur langsung di sumsum tulang belakang.',
    steps: [
      {
        stepNumber: 1,
        nodeTitle: 'Reseptor (Kulit)',
        nodeShort: 'Reseptor',
        role: 'Mendeteksi bahaya panas',
        detail: 'Termoreseptor dan reseptor nyeri (nosiseptor) di kulit jari mendeteksi suhu tinggi mendadak dari permukaan panci panas.',
        accentHex: '#DC2626',
      },
      {
        stepNumber: 2,
        nodeTitle: 'Neuron Sensorik (Aferen)',
        nodeShort: 'Sensorik',
        role: 'Mengirim sinyal darurat cepat',
        detail: 'Impuls bahaya melesat melalui serabut saraf sensorik lengan menuju akar dorsal sumsum tulang belakang.',
        accentHex: '#0984E3',
      },
      {
        stepNumber: 3,
        nodeTitle: 'Sumsum Tulang Belakang (Konektor)',
        nodeShort: 'Sumsum Tulang Belakang',
        role: 'Jalan pintas Lengkung Refleks',
        detail: 'Interneuron di sumsum tulang belakang langsung meneruskan impuls ke neuron motorik tanpa menunggu persetujuan otak besar.',
        accentHex: '#6C5CE7',
      },
      {
        stepNumber: 4,
        nodeTitle: 'Neuron Motorik (Eferen)',
        nodeShort: 'Motorik',
        role: 'Mengirim instruksi menghindar',
        detail: 'Neuron motorik keluar dari akar ventral sumsum tulang belakang dan menghantarkan perintah kontraksi darurat ke otot biseps.',
        accentHex: '#FDCB6E',
      },
      {
        stepNumber: 5,
        nodeTitle: 'Efektor (Otot Lengan)',
        nodeShort: 'Efektor',
        role: 'Menarik tangan seketika',
        detail: 'Otot lengan berkontraksi cepat menarik tangan menjauhi panci panas sebelum rasa perih sepenuhnya disadari otak.',
        accentHex: '#00CEC9',
      },
    ],
  },
};

export interface QuizQuestion {
  id: number;
  level: 'C1 (Mengingat)' | 'C2 (Memahami)' | 'C3 (Menerapkan)' | 'C4 (Analisis / HOTS)';
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    level: 'C1 (Mengingat)',
    topic: 'Struktur Neuron',
    question: 'Bagian sel saraf (neuron) yang berupa penjuluran pendek bercabang untuk menerima impuls dari reseptor atau neuron lain disebut...',
    options: ['Akson', 'Dendrit', 'Selubung Mielin', 'Nodus Ranvier'],
    correctIndex: 1,
    explanation: 'Dendrit berfungsi menerima impuls listrik dari reseptor atau ujung akson neuron sebelumnya dan membawanya menuju badan sel.',
  },
  {
    id: 2,
    level: 'C2 (Memahami)',
    topic: 'Konduksi Impuls',
    question: 'Mengapa impuls saraf pada akson yang memiliki selubung mielin dapat merambat jauh lebih cepat daripada akson tanpa mielin?',
    options: [
      'Karena selubung mielin menghasilkan energi ATP tambahan di sepanjang akson',
      'Karena impuls melompat dari satu Nodus Ranvier ke Nodus Ranvier berikutnya (konduksi saltatori)',
      'Karena badan sel mendorong impuls menggunakan cairan serebrospinal',
      'Karena mielin memperpendek jarak fisik antara otak dan otot tangan',
    ],
    correctIndex: 1,
    explanation: 'Selubung mielin berperan sebagai isolator sehingga pertukaran ion hanya terjadi di celah Nodus Ranvier. Akibatnya impuls melompat cepat (konduksi saltatori).',
  },
  {
    id: 3,
    level: 'C1 (Mengingat)',
    topic: 'Sinapsis',
    question: 'Zat kimia khusus yang dilepaskan pada celah sinapsis untuk meneruskan impuls dari ujung akson satu neuron ke neuron berikutnya adalah...',
    options: ['Hemoglobin', 'Neurotransmiter', 'Mioglobin', 'Insulin'],
    correctIndex: 1,
    explanation: 'Pada celah sinapsis, impuls listrik memicu pelepasan neurotransmiter (seperti asetilkolin atau dopamin) untuk merangsang membran pascasinaps.',
  },
  {
    id: 4,
    level: 'C2 (Memahami)',
    topic: 'Otak & Fungsinya',
    question: 'Seseorang mengalami cedera kepala ringan di bagian belakang bawah sehingga kesulitan menjaga keseimbangan saat berjalan dan sering limbung. Bagian otak yang kemungkinan terganggu adalah...',
    options: ['Otak besar (Serebrum) lobus frontal', 'Otak kecil (Serebelum)', 'Sumsum lanjutan (Medula oblongata)', 'Hipotalamus'],
    correctIndex: 1,
    explanation: 'Otak kecil (serebelum) adalah pusat koordinasi gerakan otot rangka, keseimbangan tubuh, dan pengaturan postur.',
  },
  {
    id: 5,
    level: 'C2 (Memahami)',
    topic: 'Sumsum Lanjutan',
    question: 'Saat kita tertidur lelap, denyut jantung dan ritme pernapasan tetap berlangsung teratur tanpa perlu kita pikirkan. Aktivitas vital ini dikendalikan oleh...',
    options: ['Medula oblongata (Sumsum lanjutan)', 'Lobus oksipitalis serebrum', 'Saraf somatik kranial', 'Serebelum'],
    correctIndex: 0,
    explanation: 'Medula oblongata mengatur fungsi otonom vital seperti denyut jantung, tekanan darah, laju pernapasan, batuk, bersin, dan menelan.',
  },
  {
    id: 6,
    level: 'C3 (Menerapkan)',
    topic: 'Saraf Otonom',
    question: 'Ketika seorang siswa tiba-tiba diminta maju berpidato tanpa persiapan, pupil matanya melebar, jantungnya berdebar cepat, dan mulutnya terasa kering. Respons tersebut dipicu oleh aktivitas...',
    options: [
      'Sistem saraf parasimpatik',
      'Sistem saraf somatik',
      'Sistem saraf simpatik',
      'Interneuron serebelum',
    ],
    correctIndex: 2,
    explanation: 'Saraf simpatik bekerja dominan dalam kondisi stres atau siaga (fight or flight): mempercepat denyut jantung, melebarkan pupil, dan mengurangi sekresi ludah.',
  },
  {
    id: 7,
    level: 'C2 (Memahami)',
    topic: 'Gerak Refleks',
    question: 'Urutan jalannya impuls yang tepat pada peristiwa gerak refleks ketika kaki menginjak paku secara tiba-tiba adalah...',
    options: [
      'Reseptor → Neuron motorik → Otak besar → Neuron sensorik → Efektor',
      'Reseptor → Neuron sensorik → Sumsum tulang belakang → Neuron motorik → Efektor',
      'Reseptor → Neuron sensorik → Otak besar → Neuron motorik → Efektor',
      'Efektor → Neuron sensorik → Sumsum lanjutan → Neuron motorik → Reseptor',
    ],
    correctIndex: 1,
    explanation: 'Gerak refleks melewati lengkung refleks: Reseptor → Neuron sensorik → Sumsum tulang belakang (interneuron) → Neuron motorik → Efektor.',
  },
  {
    id: 8,
    level: 'C3 (Menerapkan)',
    topic: 'Jenis Neuron',
    question: 'Jika bagian akson neuron motorik pada lengan kanan mengalami kerusakan parah sementara neuron sensoriknya tetap sehat, kondisi yang paling mungkin dialami pasien adalah...',
    options: [
      'Tangan kanan tidak dapat merasakan panas atau sentuhan, tetapi masih bisa digerakkan bebas',
      'Tangan kanan masih bisa merasakan sentuhan dan nyeri, tetapi otot tangan sulit atau tidak bisa digerakkan',
      'Tangan kanan bergerak di luar kendali terus-menerus tanpa adanya rangsangan',
      'Kedua kaki ikut lumpuh karena semua saraf sensorik berasal dari lengan',
    ],
    correctIndex: 1,
    explanation: 'Neuron sensorik yang utuh tetap mengirim rasa sentuhan/nyeri ke otak, namun rusaknya neuron motorik memutus perintah dari pusat saraf menuju otot (efektor).',
  },
  {
    id: 9,
    level: 'C4 (Analisis / HOTS)',
    topic: 'Analisis Impuls & Obat',
    question: 'Racun alami bernama kurare bekerja dengan cara menempel pada reseptor asetilkolin di celah sinapsis otot rangka sehingga neurotransmiter gagal berikatan. Dampak fisiologis paling tepat akibat paparan racun ini adalah...',
    options: [
      'Otot mengalami kejang terus-menerus karena impuls listrik mengalir tanpa henti',
      'Impuls dari neuron motorik gagal memicu kontraksi otot sehingga terjadi kelumpuhan otot',
      'Kecepatan impuls pada dendrit meningkat dua kali lipat',
      'Selubung mielin terkelupas sehingga sumsum tulang belakang berhenti bekerja',
    ],
    correctIndex: 1,
    explanation: 'Jika reseptor asetilkolin pada membran otot diblokir, neurotransmiter tidak bisa membuka saluran ion di sel otot sehingga sinyal kontraksi terputus dan otot menjadi lumpuh (lemas).',
  },
  {
    id: 10,
    level: 'C4 (Analisis / HOTS)',
    topic: 'Analisis Kasus Klinis',
    question: 'Dalam pemeriksaan refleks lutut (patella), seorang pasien tidak menunjukkan gerakan kaki menyentak saat tendonnya diketuk. Namun, saat diminta menendang secara sadar, pasien mampu menggerakkan kakinya dengan normal. Berdasarkan fakta ini, gangguan kemungkinan besar terjadi pada...',
    options: [
      'Korteks motorik otak besar',
      'Otot paha depan (efektor)',
      'Jalur lengkung refleks pada neuron sensorik atau interneuron di segmen sumsum tulang belakang terkait',
      'Sumsum lanjutan (medula oblongata)',
    ],
    correctIndex: 2,
    explanation: 'Pasien masih mampu menendang secara sadar, artinya otot dan neuron motorik dari otak berfungsi baik. Kegagalan refleks mengindikasikan gangguan lokal pada reseptor tendon, neuron sensorik, atau interneuron di sumsum tulang belakang.',
  },
  {
    id: 11,
    level: 'C4 (Analisis / HOTS)',
    topic: 'Sistem Saraf Pusat',
    question: 'Perhatikan kasus: Seorang pasien pasca-kecelakaan masih bisa melihat tulisan di papan dengan jelas, namun ia kesulitan memahami arti kata yang dibacanya serta kesulitan berbicara lancar. Bagian otak yang paling mungkin terdampak adalah...',
    options: [
      'Lobus oksipitalis dan serebelum',
      'Area asosiasi bahasa di lobus temporalis dan lobus frontalis otak besar',
      'Medula oblongata dan pons varolii',
      'Sumsum tulang belakang bagian leher',
    ],
    correctIndex: 1,
    explanation: 'Kemampuan melihat jelas menandakan lobus oksipitalis aman. Kesulitan memahami bahasa (area Wernicke di lobus temporalis) dan berbicara lancar (area Broca di lobus frontalis) merupakan fungsi korteks serebrum.',
  },
  {
    id: 12,
    level: 'C4 (Analisis / HOTS)',
    topic: 'Perbandingan Waktu Reaksi',
    question: 'Mengapa waktu reaksi saat kita mengklik layar begitu tombol berubah warna (± 250 ms) jauh lebih lama dibandingkan waktu gerak refleks menarik tangan dari api (± 45 ms)?',
    options: [
      'Karena jari tangan memiliki lebih sedikit selubung mielin daripada lengan',
      'Karena klik layar melibatkan pemrosesan sadar di korteks visual & motorik otak besar melalui banyak sinapsis, sedangkan refleks hanya memintas lewat sumsum tulang belakang',
      'Karena cahaya layar merambat lebih lambat daripada energi panas api',
      'Karena gerak sadar dikendalikan oleh saraf parasimpatik yang bekerja lambat',
    ],
    correctIndex: 1,
    explanation: 'Uji reaksi visual adalah gerak sadar: impuls menempuh jalur lebih panjang (mata → otak besar untuk dianalisis → sumsum tulang belakang → otot jari) melewati jauh lebih banyak sinapsis dibanding lengkung refleks spinal.',
  },
];
