/**
 * AgroLink Sabah — Verified Baseline, Pilot Config, and Explicitly Labeled Demo Data
 *
 * Strict Data Integrity Guardrail:
 * - No fabricated platform revenue, traction, or margin recapture claims.
 * - Verified official/fieldwork stats carry exact citations (Task 1, DOSM, DOA).
 * - Sample batches, prices, and lorry capacity are explicitly marked as DEMO / ILLUSTRATIVE.
 */

export const PILOT_CONFIG = {
  isDemoMode: true,
  buyerFeeRate: 0.03,       // Primary pilot rate: 3% buyer-side transaction fee
  pilotTestRates: [0.02, 0.03], // Task 2 Section 3.2: compare 2% vs 3% in pilot
  farmerFeeRate: 0,         // RM0 platform fee for farmers during pilot
  driverFeeRate: 0,         // RM0 platform fee for drivers during pilot
  illustrativePooledDeliveryPerKg: 0.25, // Illustrative pooled estimate to test in pilot
  supportPhoneDisplay: '+60 11-0000 0013 (Pilot Desk)',
  supportWhatsappNumber: '601100000013',
  corridorDistanceKm: 100
};

export const CROPS = [
  {
    id: 'cabbage',
    emoji: '🥬',
    nameBm: 'Kubis Bulat',
    nameEn: 'Round Cabbage',
    gradeBm: 'Gred A / Segar',
    gradeEn: 'Grade A / Fresh',
    refRangeRm: 'RM2.20 – RM3.50 / kg',
    pilotPriority: true,
    sourceNote: 'DOA 2024 (Ranau: 7,578 tan) & S2-02'
  },
  {
    id: 'tomato',
    emoji: '🍅',
    nameBm: 'Tomato Tanah Tinggi',
    nameEn: 'Highland Tomato',
    gradeBm: 'Gred A',
    gradeEn: 'Grade A',
    refRangeRm: 'RM2.50 – RM3.50 / kg',
    pilotPriority: true,
    sourceNote: 'S1-04 (Kontrak FAMA RM2.50/kg; Pemborong RM3.00/kg)'
  },
  {
    id: 'cucumber',
    emoji: '🥒',
    nameBm: 'Timun Segar',
    nameEn: 'Fresh Cucumber',
    gradeBm: 'Gred A / Campur',
    gradeEn: 'Grade A / Standard',
    refRangeRm: 'RM2.00 – RM3.50 / kg',
    pilotPriority: true,
    sourceNote: 'S1-04 (Contoh ladang RM2.00/kg; Pasar RM4.00/kg)'
  },
  {
    id: 'eggplant',
    emoji: '🍆',
    nameBm: 'Terung Panjang',
    nameEn: 'Eggplant (Brinjal)',
    gradeBm: 'Gred A',
    gradeEn: 'Grade A',
    refRangeRm: 'RM3.00 – RM4.50 / kg',
    pilotPriority: true,
    sourceNote: 'S1-04 (Jangka hayat tuaian ~3 bulan)'
  },
  {
    id: 'choysum',
    emoji: '🥬',
    nameBm: 'Sawi Hijau',
    nameEn: 'Choy Sum',
    gradeBm: 'Segar / Ikat atau Kg',
    gradeEn: 'Fresh / Bundle or Kg',
    refRangeRm: 'RM3.00 – RM4.50 / kg',
    pilotPriority: false,
    sourceNote: 'S2-04 (Rujukan pasar subuh RM15/ikat)'
  }
];

export const ROUTE_STOPS = [
  { id: 'kundasang', nameBm: 'Depot Kundasang / PPK', nameEn: 'Kundasang / PPK Depot', elevationM: 1500, km: 0, roleBm: 'Mula / Pusat Kutipan', roleEn: 'Origin / Collection Hub' },
  { id: 'nabalu', nameBm: 'Pekan Nabalu', nameEn: 'Pekan Nabalu', elevationM: 900, km: 34, roleBm: 'Hentian Laluan', roleEn: 'Route Stop' },
  { id: 'tamparuli', nameBm: 'Simpang Tamparuli', nameEn: 'Tamparuli Junction', elevationM: 120, km: 65, roleBm: 'Hentian Laluan', roleEn: 'Route Stop' },
  { id: 'inanam', nameBm: 'Inanam', nameEn: 'Inanam', elevationM: 25, km: 89, roleBm: 'Serahan Awal KK', roleEn: 'KK Early Drop-off' },
  { id: 'kk', nameBm: 'Kota Kinabalu (Pasar / Restoran / Kantin)', nameEn: 'Kota Kinabalu (Markets / F&B / Canteens)', elevationM: 5, km: 100, roleBm: 'Destinasi Akhir', roleEn: 'Final Destination' }
];

export const KK_DROPOFF_ZONES = [
  { id: 'sulaman', labelBm: 'Sulaman Sentral (Gerai Pasar)', labelEn: 'Sulaman Sentral (Market Stall)' },
  { id: 'alamesra', labelBm: 'Alamesra / UMS (Restoran & Kantin)', labelEn: 'Alamesra / UMS (F&B & Canteen)' },
  { id: 'inanam', labelBm: 'Inanam / Menggatal', labelEn: 'Inanam / Menggatal' },
  { id: 'kk_central', labelBm: 'Pusat Bandar Kota Kinabalu', labelEn: 'Kota Kinabalu City Centre' }
];

// Initial illustrative pilot batches (explicitly flagged isDemo: true)
export const INITIAL_BATCHES = [
  {
    id: 'DEMO-01',
    isDemo: true,
    farmerName: 'Contoh Petani A (Kundasang)',
    farmerNameEn: 'Demo Farmer A (Kundasang)',
    subDistrict: 'Kundasang / PPK',
    cropId: 'cabbage',
    weightKg: 300,
    minOrderKg: 30,
    pricePerKg: 2.60,
    isSurplus: true,
    pickupWindowBm: 'Esok, 6:00 PG',
    pickupWindowEn: 'Tomorrow, 6:00 AM',
    deliveryWindowBm: 'Esok, 10:30 PG (KK)',
    deliveryWindowEn: 'Tomorrow, 10:30 AM (KK)',
    paymentTerm: 'POD', // Pay on Delivery
    status: 'pooled', // 'ready' | 'pooled' | 'delivered' | 'paid'
    phone: '601100000013',
    hasWhatsapp: true,
    photoTone: '#dcfce7'
  },
  {
    id: 'DEMO-02',
    isDemo: true,
    farmerName: 'Contoh Petani B (Pekan Ranau)',
    farmerNameEn: 'Demo Farmer B (Pekan Ranau)',
    subDistrict: 'Pekan Ranau',
    cropId: 'cucumber',
    weightKg: 100,
    minOrderKg: 20,
    pricePerKg: 2.20,
    isSurplus: true,
    pickupWindowBm: 'Esok, 6:30 PG',
    pickupWindowEn: 'Tomorrow, 6:30 AM',
    deliveryWindowBm: 'Esok, 10:30 PG (KK)',
    deliveryWindowEn: 'Tomorrow, 10:30 AM (KK)',
    paymentTerm: 'POD',
    status: 'pooled',
    phone: '601100000013',
    hasWhatsapp: true,
    photoTone: '#d1fae5'
  },
  {
    id: 'DEMO-03',
    isDemo: true,
    farmerName: 'Contoh Petani C (Kundasang — Bantuan Telefon/PPK)',
    farmerNameEn: 'Demo Farmer C (Kundasang — Phone/PPK Assisted)',
    subDistrict: 'Kundasang',
    cropId: 'tomato',
    weightKg: 180,
    minOrderKg: 25,
    pricePerKg: 2.80,
    isSurplus: false,
    pickupWindowBm: 'Esok, 7:00 PG',
    pickupWindowEn: 'Tomorrow, 7:00 AM',
    deliveryWindowBm: 'Esok, 11:00 PG (KK)',
    deliveryWindowEn: 'Tomorrow, 11:00 AM (KK)',
    paymentTerm: 'POD',
    status: 'ready',
    phone: '601100000013',
    hasWhatsapp: false, // Mirrors S1-02 who has no WhatsApp/FB and relies on phone/PPK
    photoTone: '#fee2e2'
  },
  {
    id: 'DEMO-04',
    isDemo: true,
    farmerName: 'Contoh Petani D (Ranau)',
    farmerNameEn: 'Demo Farmer D (Ranau)',
    subDistrict: 'Ranau',
    cropId: 'eggplant',
    weightKg: 120,
    minOrderKg: 15,
    pricePerKg: 3.20,
    isSurplus: false,
    pickupWindowBm: 'Hari Ini, 5:00 PTG (Kutipan PPK)',
    pickupWindowEn: 'Today, 5:00 PM (PPK Hub)',
    deliveryWindowBm: 'Esok, 10:30 PG (KK)',
    deliveryWindowEn: 'Tomorrow, 10:30 AM (KK)',
    paymentTerm: 'POD',
    status: 'ready',
    phone: '601100000013',
    hasWhatsapp: true,
    photoTone: '#ede9fe'
  }
];

export const INITIAL_LORRY = {
  isDemo: true,
  labelBm: 'Lori Petani-Pemandu (Contoh Pilot)',
  labelEn: 'Farmer-Driver Lorry (Pilot Demo)',
  driverNoteBm: 'Pemilik lori bawa hasil sendiri & buka ruang kosong untuk kongsi muatan (Model S3-02).',
  driverNoteEn: 'Farmer-driver hauls own harvest & opens leftover space for pooled loads (S3-02 model).',
  totalCapacityKg: 1500,
  ownHarvestKg: 550, // Driver's own farm produce already loaded
  departureTimeBm: 'Esok, 6:00 PG dari Kundasang',
  departureTimeEn: 'Tomorrow, 6:00 AM from Kundasang',
  driverPhone: '601100000013'
};

// Strictly sourced facts + clearly separated unknowns/assumptions (Task 1 & Task 2)
export const TRANSPARENCY_DATA = {
  verifiedFacts: [
    {
      labelBm: 'Temubual Penemuan Pelanggan (Task 1, n=10)',
      labelEn: 'Customer Discovery Interviews (Task 1, n=10)',
      valueBm: '4 petani (3/4 berminat & beri nombor telefon), 4 pembeli KK (3/4 berminat; 1 pembeli pasar subuh S2-04 menolak), 2 pemandu lori (1/2 pemandu-petani S3-02 bersetuju; S3-01 menolak aplikasi rumit).',
      valueEn: '4 farmers (3/4 interested & left phone numbers), 4 KK buyers (3/4 interested; 1 daily dawn-market buyer S2-04 declined), 2 lorry drivers (1/2 farmer-driver S3-02 agreed; S3-01 rejected complex apps).'
    },
    {
      labelBm: 'Pengeluaran Sayur Sabah & Kubis Ranau (DOA 2025)',
      labelEn: 'Sabah Vegetables & Ranau Cabbage Output (DOA 2025)',
      valueBm: 'Sabah: 46,682 tan (2022) & 46,336 tan (2024). Daerah Ranau: 7,578 tan kubis (2024, Jadual C14). Rekod projek terdahulu mencatat 22,546.8 tan jumlah sayur tahunan di Ranau (konteks daerah, bukan jualan AgroLink).',
      valueEn: 'Sabah: 46,682 tonnes (2022) & 46,336 tonnes (2024). Ranau district: 7,578 tonnes cabbage (2024, Table C14). Earlier project docs note 22,546.8 tonnes annual Ranau vegetable output (district context, not AgroLink volume).'
    },
    {
      labelBm: 'Premis Makanan & Minuman Sabah (DOSM Banci Ekonomi 2023)',
      labelEn: 'Sabah F&B Establishments (DOSM Economic Census 2023)',
      valueBm: '7,875 premis di Sabah (5.8% daripada 136,453 di Malaysia pada 2022: 5,807 servis makanan, 788 minuman, 1,280 katering).',
      valueEn: '7,875 outlets in Sabah (5.8% of 136,453 in Malaysia in 2022: 5,807 food services, 788 beverage, 1,280 catering).'
    }
  ],
  futureObtainableData: [
    {
      labelBm: 'Data Petani & Jangka Hayat Tuaian (PELADANG / PPK & Jabatan Pertanian)',
      labelEn: 'Farmer Registry & Harvest Windows (PELADANG / PPK & DOA)',
      valueBm: 'S1-04 (LPP/PELADANG) memaklumkan PELADANG terbuka untuk berkongsi data petani dan tanaman jangka pendek di Ranau (anggaran ~9,000 ahli KPP untuk disahkan secara rasmi).',
      valueEn: 'S1-04 (LPP/PELADANG) noted PELADANG is open to sharing Ranau farmer & short-cycle crop data (~9,000 KPP members cited, to be verified officially).'
    },
    {
      labelBm: 'Data Daerah Kota Kinabalu (DOSM) & Metrik Pilot Sebenar',
      labelEn: 'KK District F&B Count (DOSM) & Live Pilot Metrics',
      valueBm: 'Bilangan premis F&B khusus daerah KK, jumlah kg sebenar dihantar, kos pengangkutan kongsi per kg, kadar kerosakan dielak, dan masa bayaran POD.',
      valueEn: 'District-specific KK F&B count, actual kg moved, pooled vs. solo RM/kg transport cost, spoilage prevented, and POD settlement speed.'
    }
  ],
  pilotAssumptions: [
    {
      labelBm: 'Penapis Pasaran KK & Pembeli Tetap (Task 2 Jadual 3.1)',
      labelEn: 'KK Share & Regular Volume Buyer Filters (Task 2 Table 3.1)',
      valueBm: 'Andaian 20% premis Sabah di KK (1,575) × 35% pembeli sayur berkala (551) × 75% minat awal = 413 premis SAM. Tahun 1 SOM = 12 premis (480 lawatan × 2.5% penukaran).',
      valueEn: 'Assumed 20% KK share (1,575) × 35% regular volume buyers (551) × 75% stated interest = 413 SAM outlets. Year-1 SOM = 12 outlets (480 team visits × 2.5% conversion).'
    },
    {
      labelBm: 'Perbelanjaan Pembeli & Ujian Yuran Transaksi 2% vs 3%',
      labelEn: 'Buyer Spend & 2% vs 3% Fee Elasticity Test',
      valueBm: 'Andaian RM2,000/bulan (RM24,000/tahun), 130 penghantaran/tahun (~RM184.62/pesanan). Yuran pembeli 3% (~RM5.54/pesanan; RM60/bulan) akan diuji berbanding 2% semasa pilot; RM0 untuk petani & pemandu.',
      valueEn: 'Assumed RM2,000/month (RM24,000/year), 130 deliveries/year (~RM184.62/order). 3% buyer fee (~RM5.54/order; RM60/month) to be A/B tested against 2% in pilot; RM0 for farmers & drivers.'
    }
  ]
};
