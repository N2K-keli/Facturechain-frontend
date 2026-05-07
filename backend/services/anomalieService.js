import prisma from "../utils/prisma.js";
import { hashData, uuidToBytes32 } from "../utils/hash.js";
import { reportAnomaly, storeAnomalyHash } from "./blockchain.service.js";
import { io } from "../index.js";

const calculateSeverity = (value, average) => {
  const ratio = average ? value / average : 1;
  if (ratio > 3) return "CRITICAL";
  if (ratio > 2) return "HIGH";
  if (ratio > 1.5) return "MEDIUM";
  if (ratio > 1.2) return "LOW";
  return "NORMAL";
};

const detectType = (value, average) => {
  const ratio = average ? value / average : 1;
  if (ratio > 3) return "CRITICAL_SPIKE";
  if (ratio > 2) return "HIGH_CONSUMPTION";
  if (ratio < 0.5) return "LOW_CONSUMPTION";
  return "NORMAL_ANOMALY";
};

export const createAnomalie = async (consommation) => {
  const avgData = await prisma.consommation.aggregate({
    where: { compteurId: consommation.compteurId },
    _avg: { valeurKwh: true }
  });

  const average = avgData._avg.valeurKwh || 0;
  const type = detectType(consommation.valeurKwh, average);
  const severity = calculateSeverity(consommation.valeurKwh, average);
  const description = `Consommation ${consommation.valeurKwh} kWh vs moyenne ${average} kWh`;

  const anomaly = await prisma.anomalie.create({
    data: {
      consommationId: consommation.id,
      type,
      severity,
      description,
    }
  });

  // blockchain
  const chain = await reportAnomaly(
    consommation.id,
    type,
    description,
    new Date()
  );

  await prisma.anomalie.update({
    where: { id: anomaly.id },
    data: { hash: chain.hash, txHash: chain.txHash }
  });

  const idBytes = uuidToBytes32(anomaly.id);
  await storeAnomalyHash(idBytes, chain.hash);

  io.to(`meter_${consommation.compteurId}`).emit("alert", anomaly);

  return anomaly;
};