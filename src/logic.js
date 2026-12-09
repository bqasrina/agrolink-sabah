import { PILOT_CONFIG } from './data.js';

export function roundRm(val) {
  return Math.round((Number(val) + Number.EPSILON) * 100) / 100;
}

export function formatRm(val) {
  return `RM${roundRm(val).toFixed(2)}`;
}

/**
 * Computes transparent buyer-side order totals before confirmation.
 * Supports 3% standard pilot rate or 2% A/B test rate; RM0 for farmers and drivers.
 */
export function calculateOrderBreakdown({
  pricePerKg,
  qtyKg,
  buyerFeeRate = PILOT_CONFIG.buyerFeeRate,
  pooledDeliveryPerKg = PILOT_CONFIG.illustrativePooledDeliveryPerKg
}) {
  const qty = Number(qtyKg) || 0;
  const unitPrice = Number(pricePerKg) || 0;
  const rate = Number(buyerFeeRate) || PILOT_CONFIG.buyerFeeRate;
  const produceSubtotal = roundRm(unitPrice * qty);
  const deliveryFee = roundRm(pooledDeliveryPerKg * qty);
  const buyerFee = roundRm(produceSubtotal * rate);
  const buyerFeeAt2Pct = roundRm(produceSubtotal * 0.02);
  const buyerFeeAt3Pct = roundRm(produceSubtotal * 0.03);
  const totalPayable = roundRm(produceSubtotal + deliveryFee + buyerFee);

  return {
    qtyKg: qty,
    pricePerKg: roundRm(unitPrice),
    buyerFeeRate: rate,
    produceSubtotal,
    deliveryFee,
    buyerFee,
    buyerFeeAt2Pct,
    buyerFeeAt3Pct,
    farmerFee: 0,
    driverFee: 0,
    totalPayable
  };
}

export function computeLorryStats(lorry, batches) {
  const pooledBatches = batches.filter((b) => b.status === 'pooled');
  const pooledKg = pooledBatches.reduce((sum, b) => sum + Number(b.weightKg || 0), 0);
  const usedKg = Number(lorry.ownHarvestKg || 0) + pooledKg;
  const totalCap = Math.max(1, Number(lorry.totalCapacityKg || 0));
  const remainingKg = totalCap - usedKg;
  const utilizationPct = Math.min(100, Math.round((usedKg / totalCap) * 100));

  return {
    pooledBatches,
    pooledKg,
    usedKg,
    totalCap,
    remainingKg,
    utilizationPct
  };
}

export function canPoolBatch(lorry, batches, batchId) {
  const target = batches.find((b) => b.id === batchId);
  if (!target || target.status === 'pooled') return { ok: false, reason: 'already_or_missing' };
  const stats = computeLorryStats(lorry, batches);
  if (Number(target.weightKg) > stats.remainingKg) {
    return { ok: false, reason: 'overload', remainingKg: stats.remainingKg };
  }
  return { ok: true };
}

export function placeDemoOrder({
  batches,
  batchId,
  qtyKg,
  buyerTypeLabel,
  dropoffLabel,
  feeRate,
  lang,
  cropsById
}) {
  const idx = batches.findIndex((b) => b.id === batchId);
  if (idx === -1) return { ok: false, reason: 'missing' };
  const target = batches[idx];
  const qty = Number(qtyKg);
  const effectiveMin = Math.min(target.minOrderKg, target.weightKg);

  if (!Number.isFinite(qty) || qty < effectiveMin || qty > target.weightKg || qty <= 0) {
    return { ok: false, reason: 'invalid_qty' };
  }

  const breakdown = calculateOrderBreakdown({
    pricePerKg: target.pricePerKg,
    qtyKg: qty,
    buyerFeeRate: feeRate
  });

  const remainingWeight = roundRm(target.weightKg - qty);
  const updatedBatches = batches.map((b, i) => {
    if (i !== idx) return b;
    return {
      ...b,
      weightKg: remainingWeight,
      minOrderKg: remainingWeight > 0 ? Math.min(b.minOrderKg, remainingWeight) : 0,
      status: b.status
    };
  });

  const crop = cropsById[target.cropId];
  const orderRecord = {
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    ts: Date.now(),
    batchId,
    status: 'pending',
    prevMinKg: target.minOrderKg,
    farmerName: target.farmerName,
    cropName: lang === 'bm' ? crop.nameBm : crop.nameEn,
    emoji: crop.emoji,
    qtyKg: qty,
    buyerTypeLabel,
    dropoffLabel,
    feeRate,
    buyerFee: breakdown.buyerFee,
    totalPayable: breakdown.totalPayable,
    paymentTerm: 'POD'
  };

  const whatsappText = buildOrderWhatsappText({
    lang,
    batch: target,
    crop,
    breakdown,
    dropoffLabel
  });

  return {
    ok: true,
    updatedBatches,
    orderRecord,
    whatsappText
  };
}

export function dispatchPooledLorry(batches) {
  let count = 0;
  const updatedBatches = batches.map((b) => {
    if (b.status === 'pooled') {
      count += 1;
      return { ...b, status: 'delivered' };
    }
    return b;
  });
  return { count, updatedBatches };
}

export function buildOrderWhatsappText({ lang, batch, crop, breakdown, dropoffLabel }) {
  const cropName = lang === 'bm' ? crop.nameBm : crop.nameEn;
  const farmer = lang === 'bm' ? batch.farmerName : batch.farmerNameEn;
  const feePct = Math.round((breakdown.buyerFeeRate || 0.03) * 100);
  if (lang === 'bm') {
    return [
      '[CONTOH PILOT AGROLINK SABAH]',
      `Sayur: ${cropName} (${breakdown.qtyKg} kg @ ${formatRm(breakdown.pricePerKg)}/kg)`,
      `Sumber: ${farmer} (${batch.subDistrict})`,
      `Hantar ke: ${dropoffLabel}`,
      `Harga Sayur: ${formatRm(breakdown.produceSubtotal)}`,
      `Kos Kongsi Lori (Anggaran): ${formatRm(breakdown.deliveryFee)}`,
      `Yuran Pembeli (${feePct}% Pilot): ${formatRm(breakdown.buyerFee)}`,
      `Yuran Petani & Pemandu: RM0.00`,
      `JUMLAH BAYAR MASA HANTAR (POD): ${formatRm(breakdown.totalPayable)}`
    ].join('\n');
  }
  return [
    '[AGROLINK SABAH PILOT DEMO]',
    `Produce: ${cropName} (${breakdown.qtyKg} kg @ ${formatRm(breakdown.pricePerKg)}/kg)`,
    `Source: ${farmer} (${batch.subDistrict})`,
    `Drop-off: ${dropoffLabel}`,
    `Produce Subtotal: ${formatRm(breakdown.produceSubtotal)}`,
    `Pooled Lorry Share (Est.): ${formatRm(breakdown.deliveryFee)}`,
    `Buyer Coordination Fee (${feePct}% Pilot): ${formatRm(breakdown.buyerFee)}`,
    `Farmer & Driver Fee: RM0.00`,
    `TOTAL PAYABLE ON DELIVERY (POD): ${formatRm(breakdown.totalPayable)}`
  ].join('\n');
}

export function buildDriverSheetText({ lang, lorry, pooledBatches, cropsById }) {
  const stats = computeLorryStats(lorry, pooledBatches);
  const lines = pooledBatches.map((b, idx) => {
    const crop = cropsById[b.cropId];
    const cropLabel = lang === 'bm' ? crop.nameBm : crop.nameEn;
    const pickup = lang === 'bm' ? b.pickupWindowBm : b.pickupWindowEn;
    const farmer = lang === 'bm' ? b.farmerName : b.farmerNameEn;
    return `${idx + 1}. ${b.subDistrict} — ${cropLabel} (${b.weightKg} kg) | ${farmer} | ${pickup} | POD`;
  });

  if (lang === 'bm') {
    return [
      `[SENARAI MUATAN LORI CONTOH — AGROLINK SABAH]`,
      `Bertolak: ${lorry.departureTimeBm}`,
      `Muatan Sendiri: ${lorry.ownHarvestKg} kg | Muatan Kongsi: ${stats.pooledKg} kg | Baki Ruang: ${stats.remainingKg} kg`,
      `Yuran Pemandu: RM0 (Pilot)`,
      `--- KUTIPAN PETANI ---`,
      ...(lines.length ? lines : ['(Tiada muatan kongsi lagi)'])
    ].join('\n');
  }

  return [
    `[DEMO DRIVER LOAD SHEET — AGROLINK SABAH]`,
    `Departure: ${lorry.departureTimeEn}`,
    `Own Harvest: ${lorry.ownHarvestKg} kg | Pooled: ${stats.pooledKg} kg | Spare Space: ${stats.remainingKg} kg`,
    `Driver Fee: RM0 (Pilot)`,
    `--- FARMER PICKUPS ---`,
    ...(lines.length ? lines : ['(No pooled loads yet)'])
  ].join('\n');
}
