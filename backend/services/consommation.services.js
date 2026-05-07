import prisma from "../utils/prisma.js";
import { recordConsumption, storeConsumptionHash } from "./blockchain.service.js";
import { createAnomalie } from "./anomalieService.js";
import { hashData, uuidToBytes32 } from "../utils/hash.js";
import { io } from "../index.js";

export const createConsommation = async (meterId, value) => {

  const meter = await prisma.compteur.findUnique({
    where: { id: meterId },
    include: { user: true }
  });

  if (!meter) throw new Error("Meter not found");

  const conso = await prisma.consommation.create({
    data: {
      compteurId: meterId,
      valeurKwh: value,
      date: new Date(),
      userAddress: meter.user?.address
    }
  });

  // hash + blockchain
  const hash = hashData(conso);
  const chain = await recordConsumption(meterId, value, Date.now());

  await prisma.consommation.update({
    where: { id: conso.id },
    data: {
      hash: chain.hash,
      txHash: chain.txHash
    }
  });

  const idBytes = uuidToBytes32(conso.id);
  await storeConsumptionHash(idBytes, chain.hash);

  // anomaly detection
  if (conso.valeurKwh > 900) {
    await createAnomalie(conso);
  }

  io.to(`meter_${meterId}`).emit("newConsumption", {
    compteurId: meterId,
    valeurKwh: conso.valeurKwh,
    date: conso.date
  });

  return conso;
};