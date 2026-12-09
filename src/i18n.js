/**
 * Plain-language BM & EN strings for AgroLink Sabah.
 * Avoids technical/enterprise jargon ("Control Tower", "Off-Taker", "Consolidation").
 */

export const I18N = {
  bm: {
    brandTitle: 'AgroLink Sabah',
    brandSubtitle: 'Laluan Ranau–Kundasang ke Kota Kinabalu • Kongsi Lori & Hasil Tani',
    demoBannerTitle: 'MOD CONTOH PILOT (DATA ILUSTRASI)',
    demoBannerBody: 'Semua senarai sayur, nama contoh, dan kapasiti lori di bawah ialah data ilustrasi untuk ujian MVP — bukan jualan atau jumlah sebenar. Yuran Petani & Pemandu: RM0 (Pilot).',
    resetDemoBtn: 'Set Semula Demo',
    resetDoneMsg: 'Data contoh telah diset semula.',
    fontLabel: 'Saiz Tulisan:',
    helpBtn: 'Bantuan WhatsApp / Telefon',
    kpiRow: [
      {
        icon: '🛣️',
        label: 'Laluan Pilot (~100 km)',
        value: 'Kundasang → KK',
        note: '5 hentian kutipan & serahan'
      },
      {
        icon: '🥬',
        label: 'Konteks Daerah (DOA 2024)',
        value: '7,578 Tan Kubis',
        note: 'Pengeluaran Ranau (bukan jualan platform)'
      },
      {
        icon: '💳',
        label: 'Yuran Pilot Semasa',
        value: '3% Pembeli • RM0 Petani',
        note: 'Ujian perbandingan 2% vs 3% (Pemandu RM0)'
      }
    ],
    rolePrompt: 'Pilih Paparan Anda:',
    nav: {
      buyer: 'Beli Hasil',
      farmer: 'Daftar Hasil',
      driver: 'Kongsi Lori',
      corridor: 'Laluan & Data'
    },
    status: {
      ready: 'Sedia Dikutip',
      pooled: 'Dalam Lori',
      delivered: 'Sudah Hantar',
      paid: 'Sudah Bayar (POD)'
    },
    badges: {
      demo: 'CONTOH DEMO',
      surplus: 'Lebihan / Elak Lambakan',
      pod: 'Bayar Masa Hantar (POD)',
      zeroFee: 'RM0 Yuran Petani & Pemandu',
      noWa: 'Daftar Telefon / PPK (Tiada WhatsApp)'
    },
    buyer: {
      heading: 'Senarai Sayur Segar dari Kundasang & Ranau',
      sub: 'Untuk pembeli bergantung pembekal & jadual berkala (gerai pasar, restoran, kantin). Harga per kg, kos lori kongsi & yuran dipaparkan jelas sebelum pesan.',
      scopeNotice: 'Nota Skop Pilot: Direka untuk pembeli yang mahu bekalan konsisten & penghantaran kongsi. Pembeli harian pasar subuh tidak dipaksa menukar rutin.',
      filterAll: 'Semua Sayur',
      filterSurplus: 'Lebihan / Harga Jimat Sahaja',
      minOrder: 'Min. Pesan',
      available: 'Baki Ada',
      pickup: 'Kutipan',
      delivery: 'Anggaran Tiba KK',
      orderQtyLabel: 'Kuantiti Pesanan (kg)',
      buyerTypeLabel: 'Jenis Perniagaan Pembeli (Skop Pilot)',
      buyerTypes: [
        { id: 'stall', label: 'Gerai Pasar Sayur (cth. Sulaman Sentral)' },
        { id: 'restaurant', label: 'Restoran / Kafe (cth. Alamesra)' },
        { id: 'canteen', label: 'Kantin / Katering (cth. UMS / KK)' }
      ],
      feeModeLabel: 'Kadar Yuran Ujian Pilot (Task 2)',
      feeModes: [
        { rate: 0.03, label: '3% Yuran Pilot Piawai' },
        { rate: 0.02, label: '2% Yuran Ujian A/B' }
      ],
      selectToOrder: 'Pilih untuk Pesan',
      askWhatsapp: 'Tanya via WhatsApp',
      callPhone: 'Telefon Terus',
      checkoutTitle: 'Ringkasan Pesanan & Kos Jelas (Sebelum Sah)',
      emptyCart: 'Tiada stok tersedia atau pilih mana-mana sayur di sebelah kiri untuk lihat pengiraan harga penuh.',
      dropoffLabel: 'Lokasi Hantar di Kota Kinabalu',
      produceSubtotal: 'Jumlah Harga Sayur',
      pooledDelivery: 'Kos Kongsi Lori (Anggaran Ilustrasi RM0.25/kg)',
      platformFee: 'Yuran Koordinasi Pembeli',
      farmerDriverFee: 'Yuran Petani & Pemandu (Pilot)',
      totalPayable: 'Jumlah Bayar Masa Terima (POD)',
      pilotAbNote: 'Perbandingan Ujian Pilot (Task 2): Pada 2% yuran ialah',
      pilotAbNoteAlt: 'Pada 3% yuran ialah',
      confirmBtn: 'Hantar Pesanan (Bayar Masa Hantar)',
      whatsappOrderBtn: 'Salin / Hantar Pesanan ke WhatsApp',
      orderSuccess: 'Pesanan contoh direkod & baki stok telah dikemaskini! Gunakan ringkasan WhatsApp di bawah untuk pengesahan pantas.',
      qtyError: 'Sila masukkan kuantiti antara minimum pesanan dan baki tersedia.',
      priceDynamicNote: 'Nota: Harga berubah mengikut pengeluaran hasil semasa (lebih adil daripada harga tetap jika bekalan berubah).',
      ordersHistoryTitle: 'Rekod Pesanan Contoh (Sesi Ini)'
    },
    farmer: {
      heading: 'Daftar Hasil Tuaian atau Lebihan Sayur',
      sub: 'Ringkas dan pantas untuk petani di Ranau & Kundasang. Fokus pada tanaman jangka pendek (kubis, tomato, timun, terung) dan bayaran terus masa hantar.',
      scopeNotice: 'Nota Skop: Terbuka kepada petani kecil tanpa ikatan kontrak benih pemborong. Kerjasama data tanaman & pusat kutipan dicadangkan bersama PELADANG / PPK & Jabatan Pertanian.',
      formTitle: 'Rekod Hasil Baru (4 Langkah Mudah)',
      farmerName: 'Nama Petani / Koperasi',
      farmerNamePlaceholder: 'Contoh: Siti / Koperasi Kundasang',
      subDistrict: 'Kawasan / Pusat Kutipan',
      crop: 'Jenis Sayur (Jangka Pendek)',
      weight: 'Berat Sedia Ada (kg)',
      minOrder: 'Minimum Belian (kg)',
      price: 'Harga Ladang (RM / kg)',
      surplusCheck: 'Tandakan sebagai Lebihan / Elak Lambakan (Banjir atau Musim Puncak)',
      hasWaCheck: 'Saya guna WhatsApp (jika tidak, pilih bantuan telefon / PPK)',
      submitBtn: '+ Terbitkan Hasil (Yuran RM0)',
      myBatchesTitle: 'Senarai Hasil Semasa & Status Bayaran (POD)',
      offlineBoxTitle: 'Tiada WhatsApp atau Susah Guna Telefon?',
      offlineBoxBody: 'Petani boleh telefon terus penyelaras atau hantar ke pusat kutipan PPK/PELADANG untuk didaftarkan ke dalam sistem.',
      markDelivered: 'Tanda Sudah Hantar',
      markPaid: 'Sahkan Bayar Masa Hantar (POD)',
      addedSuccess: 'Hasil contoh telah ditambah ke senarai aktif!'
    },
    driver: {
      heading: 'Kongsi Muatan Lori (Fokus Pemandu-Petani)',
      sub: 'Isi ruang lori yang masih kosong selepas muat sayur sendiri untuk bantu tampung kos minyak. Yuran platform RM0 untuk pemandu.',
      scopeNotice: 'Nota Skop (Task 1): Pemandu tradisional yang selesa dengan WhatsApp/telefon tidak dipaksa guna aplikasi rumit — penyelaras boleh hantar 1 mesej senarai muatan terus ke WhatsApp.',
      capacityTitle: 'Kapasiti Lori & Ruang Kosong Semasa',
      totalCap: 'Muatan Maksimum Lori (kg)',
      ownLoad: 'Muatan Sayur Sendiri (kg)',
      pooledLoad: 'Muatan Kongsi Petani Lain (kg)',
      freeSpace: 'Ruang Masih Kosong',
      updateCapBtn: 'Kemaskini Ruang Lori',
      dispatchBtn: 'Hantar Lori Sekarang (Tukar ke Sudah Hantar)',
      dispatchedMsg: 'Lori contoh dihantar! Semua muatan dalam lori ditanda Sudah Hantar.',
      noPooledErr: 'Tiada muatan kongsi dalam lori untuk dihantar.',
      stagedTitle: 'Pilih Hasil Petani untuk Masuk Lori',
      poolBtn: '+ Masuk Lori',
      unpoolBtn: 'Keluarkan',
      overloadErr: 'Ruang lori tidak mencukupi! Kurangkan muatan lain atau besarkan kapasiti lori.',
      sheetTitle: 'Senarai Kutipan & Hantaran (Salinan WhatsApp)',
      copySheetBtn: 'Salin Senarai untuk WhatsApp Pemandu',
      copiedMsg: 'Senarai muatan disalin! Boleh tampal terus ke WhatsApp.'
    },
    corridor: {
      heading: 'Laluan Kundasang–KK, Harga Rujukan & Ketelusan Data',
      sub: 'Menunjukkan laluan sebenar 100 km dari tanah tinggi ke Kota Kinabalu serta pemisahan jelas antara fakta disahkan, data masa depan, dan andaian pilot.',
      routeTitle: 'Profil Ketinggian & Laluan Ranau–Kundasang ke Kota Kinabalu (~100 km)',
      pricesTitle: 'Harga Rujukan Tanaman Jangka Pendek (Konteks Temubual & DOA)',
      pricesNote: 'Harga tidak statik — berubah mengikut pengeluaran hasil semasa (maklum balas S1-04).',
      verifiedTitle: '1. Fakta Disahkan (Task 1, DOSM & DOA)',
      futureTitle: '2. Data Boleh Diperoleh Masa Depan (Agensi & Pilot)',
      assumptionsTitle: '3. Andaian Eksplisit untuk Diuji dalam Pilot'
    }
  },
  en: {
    brandTitle: 'AgroLink Sabah',
    brandSubtitle: 'Ranau–Kundasang to Kota Kinabalu • Shared Lorry & Produce Hub',
    demoBannerTitle: 'PILOT DEMO MODE (ILLUSTRATIVE DATA)',
    demoBannerBody: 'All produce rows, sample names, and lorry capacities below are illustrative MVP demo data — not real revenue or live volume. Farmer & Driver Fee: RM0 (Pilot).',
    resetDemoBtn: 'Reset Demo',
    resetDoneMsg: 'Demo data has been reset.',
    fontLabel: 'Text Size:',
    helpBtn: 'WhatsApp / Call Help',
    kpiRow: [
      {
        icon: '🛣️',
        label: 'Pilot Corridor (~100 km)',
        value: 'Kundasang → KK',
        note: '5 pickup & drop-off stops'
      },
      {
        icon: '🥬',
        label: 'District Context (DOA 2024)',
        value: '7,578 Tonnes Cabbage',
        note: 'Ranau output (not platform volume)'
      },
      {
        icon: '💳',
        label: 'Pilot Fee Structure',
        value: '3% Buyer • RM0 Farmer',
        note: 'Testing 2% vs 3% (Driver RM0)'
      }
    ],
    rolePrompt: 'Choose Your View:',
    nav: {
      buyer: 'Buy Produce',
      farmer: 'Post Harvest',
      driver: 'Pool Lorry',
      corridor: 'Route & Data'
    },
    status: {
      ready: 'Ready for Pickup',
      pooled: 'On Lorry',
      delivered: 'Delivered',
      paid: 'Paid (POD)'
    },
    badges: {
      demo: 'DEMO DATA',
      surplus: 'Surplus / Prevent Dumping',
      pod: 'Pay on Delivery (POD)',
      zeroFee: 'RM0 Farmer & Driver Fee',
      noWa: 'Phone / PPK Assisted (No WhatsApp)'
    },
    buyer: {
      heading: 'Fresh Produce from Kundasang & Ranau',
      sub: 'Built for supplier-dependent & scheduled commercial buyers (market stalls, restaurants, canteens). Upfront RM/kg, pooled delivery share, and fee shown before ordering.',
      scopeNotice: 'Pilot Scope Note: Focused on buyers seeking reliable restocking and pooled delivery savings. Daily dawn-market (pasar subuh) buyers are not forced to change routines.',
      filterAll: 'All Produce',
      filterSurplus: 'Surplus / Best Value Only',
      minOrder: 'Min. Order',
      available: 'Available',
      pickup: 'Pickup',
      delivery: 'Est. KK Arrival',
      orderQtyLabel: 'Order Quantity (kg)',
      buyerTypeLabel: 'Buyer Business Type (Pilot Scope)',
      buyerTypes: [
        { id: 'stall', label: 'Market Vegetable Stall (e.g. Sulaman Sentral)' },
        { id: 'restaurant', label: 'Restaurant / F&B (e.g. Alamesra)' },
        { id: 'canteen', label: 'Canteen / Catering (e.g. UMS / KK)' }
      ],
      feeModeLabel: 'Pilot Fee Rate Test (Task 2)',
      feeModes: [
        { rate: 0.03, label: '3% Standard Pilot Fee' },
        { rate: 0.02, label: '2% A/B Test Fee' }
      ],
      selectToOrder: 'Select to Order',
      askWhatsapp: 'Ask on WhatsApp',
      callPhone: 'Direct Call',
      checkoutTitle: 'Clear Order & Fee Summary (Before Confirming)',
      emptyCart: 'No open stock left or select any produce item on the left to preview the full cost breakdown.',
      dropoffLabel: 'Kota Kinabalu Drop-off Area',
      produceSubtotal: 'Produce Subtotal',
      pooledDelivery: 'Pooled Lorry Share (Illustrative RM0.25/kg)',
      platformFee: 'Buyer Coordination Fee',
      farmerDriverFee: 'Farmer & Driver Fee (Pilot)',
      totalPayable: 'Total Payable on Delivery (POD)',
      pilotAbNote: 'Pilot Test Comparison (Task 2): At 2%, buyer fee equals',
      pilotAbNoteAlt: 'At 3%, buyer fee equals',
      confirmBtn: 'Place Order (Pay on Delivery)',
      whatsappOrderBtn: 'Copy / Send Order to WhatsApp',
      orderSuccess: 'Demo order recorded & remaining stock updated! Use the WhatsApp summary below for quick confirmation.',
      qtyError: 'Please enter a quantity between the minimum order and available stock.',
      priceDynamicNote: 'Note: Prices adjust with current harvest output (more flexible than fixed contracts when supply shifts).',
      ordersHistoryTitle: 'Demo Orders Placed (This Session)'
    },
    farmer: {
      heading: 'Post Fresh Harvest or Surplus Produce',
      sub: 'Simple workflow for Ranau & Kundasang smallholders. Starts with short-cycle crops (cabbage, tomato, cucumber, eggplant) and Pay on Delivery (POD).',
      scopeNotice: 'Scope Note: Targets independent smallholders not locked into wholesaler seed contracts. Crop & collection-hub links are planned with PELADANG / PPK and DOA.',
      formTitle: 'Log New Harvest (4 Simple Steps)',
      farmerName: 'Farmer / Cooperative Name',
      farmerNamePlaceholder: 'e.g. Siti / Kundasang Co-op',
      subDistrict: 'Area / Collection Point',
      crop: 'Short-Cycle Crop',
      weight: 'Available Weight (kg)',
      minOrder: 'Minimum Order (kg)',
      price: 'Farm Price (RM / kg)',
      surplusCheck: 'Mark as Surplus / Flood-Season Glut (Urgent Sale)',
      hasWaCheck: 'I use WhatsApp (uncheck for phone / PPK-assisted listing)',
      submitBtn: '+ Post Produce (RM0 Fee)',
      myBatchesTitle: 'Active Listings & Payment-on-Delivery (POD) Status',
      offlineBoxTitle: 'No WhatsApp or Uncomfortable with Apps?',
      offlineBoxBody: 'Farmers can call the pilot coordinator directly or drop produce at a PPK/PELADANG collection centre for assisted listing.',
      markDelivered: 'Mark Delivered',
      markPaid: 'Confirm Paid on Delivery (POD)',
      addedSuccess: 'Demo harvest batch added to the active list!'
    },
    driver: {
      heading: 'Pool Leftover Lorry Space (Farmer-Driver Focus)',
      sub: 'Fill unused lorry capacity after loading your own vegetables to offset fuel costs. RM0 platform fee for drivers.',
      scopeNotice: 'Scope Note (Task 1): App-reluctant traditional drivers are not forced into complex software — coordinators can send 1 simple WhatsApp load sheet.',
      capacityTitle: 'Lorry Capacity & Remaining Spare Space',
      totalCap: 'Max Lorry Capacity (kg)',
      ownLoad: 'Own Farm Harvest Loaded (kg)',
      pooledLoad: 'Pooled Other Farmers (kg)',
      freeSpace: 'Remaining Spare Space',
      updateCapBtn: 'Update Capacity',
      dispatchBtn: 'Dispatch Lorry Now (Mark Delivered)',
      dispatchedMsg: 'Demo lorry dispatched! Pooled loads marked Delivered.',
      noPooledErr: 'No pooled farmer loads on the lorry to dispatch.',
      stagedTitle: 'Pick Farmer Batches to Fill Spare Space',
      poolBtn: '+ Add to Lorry',
      unpoolBtn: 'Remove',
      overloadErr: 'Not enough lorry space left! Remove another batch or update capacity.',
      sheetTitle: 'Pickup & Drop-off Sheet (WhatsApp-Ready)',
      copySheetBtn: 'Copy Load Sheet for Driver WhatsApp',
      copiedMsg: 'Load sheet copied! Ready to paste into WhatsApp.'
    },
    corridor: {
      heading: 'Kundasang–KK Route, Reference Prices & Data Transparency',
      sub: 'Shows the 100 km highland-to-city route and clearly separates verified facts, future obtainable data, and pilot assumptions.',
      routeTitle: 'Ranau–Kundasang to Kota Kinabalu Elevation & Corridor (~100 km)',
      pricesTitle: 'Short-Cycle Crop Price Context (Interviews & DOA)',
      pricesNote: 'Prices are not static — they adjust with current harvest output (S1-04 feedback).',
      verifiedTitle: '1. Verified Facts (Task 1, DOSM & DOA)',
      futureTitle: '2. Future Obtainable Data (Agencies & Live Pilot)',
      assumptionsTitle: '3. Explicit Assumptions to Test in Pilot'
    }
  }
};
