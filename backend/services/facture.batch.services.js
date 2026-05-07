import prisma from "../utils/prisma.js";
import QRCode from "qrcode";
import { generateInvoice, storeFactureHash } from "./blockchain.service.js";
import { uuidToBytes32 } from "../utils/hash.js";
import { createAlert } from "./alerte.services.js";

const detectAnomalies = (monthlyKwh, history) => {
  const anomalies = [];

  if (!history.length) return anomalies;

  const avg = history.reduce((s, v) => s + v, 0) / history.length;

  if (monthlyKwh > avg * 2) {
    anomalies.push({ type: "HIGH_BILL", severity: "HIGH", message: "Facture élevée" });
  }

  if (monthlyKwh < avg * 0.3) {
    anomalies.push({ type: "LOW_BILL", severity: "MEDIUM", message: "Consommation faible" });
  }

  return anomalies;
};

export const generateMonthlyBills = async (meterId, year, month) => {

  // check if bill already exists
  const existing = await prisma.facture.findFirst({
    where: { meterId, year, month, status: "GENERATED" }
  });

  if (existing) return existing;

  // get meter and user
  const meter = await prisma.compteur.findUnique({
    where: { id: meterId },
    include: { user: true }
  });

  if (!meter) throw new Error("Meter not found");

  // get consumptions for the month
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0, 23, 59, 59, 999);

  const consumptions = await prisma.consommation.findMany({
    where: {
      compteurId: meterId,
      date: { gte: start, lte: end }
    }
  });

  const total = consumptions.reduce((s, c) => s + c.valeurKwh, 0);
  const montant = total * 100;

  // create bill
  const facture = await prisma.facture.create({
    data: {
      meterId,
      userId: meter.userId,
      montant,
      month,
      year,
      totalKwh: total
    }
  });

  // blockchain
  const chain = await generateInvoice(meterId, month, year, total, montant);

  // QR code
  const qrCode = await QRCode.toDataURL(
    JSON.stringify({ id: facture.id, hash: chain.hash })
  );

  await prisma.facture.update({
    where: { id: facture.id },
    data: { hash: chain.hash, txHash: chain.txHash, qrCode }
  });

  // anomaly detection from history
  const history = await prisma.facture.findMany({
    where: { meterId },
    orderBy: { createdAt: "desc" },
    take: 6
  });

  const historyValues = history.map(h => h.totalKwh);
  const anomalies = detectAnomalies(total, historyValues);

  for (const a of anomalies) {
    await prisma.anomalie.create({
      data: {
        consommationId: consumptions[0]?.id || facture.id,
        type: a.type,
        severity: a.severity,
        description: a.message,
        billId: facture.id
      }
    });

    await createAlert({
      meterId,
      userId: meter.userId,
      type: a.type,
      severity: a.severity,
      message: `Anomalie détectée: ${a.message}`
    });
  }

  // store hash on blockchain
  const idBytes = uuidToBytes32(facture.id);
  await storeFactureHash(idBytes, chain.hash);

  return facture;
};