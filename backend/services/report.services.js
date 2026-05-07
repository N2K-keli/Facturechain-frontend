import prisma from "../utils/prisma.js";
import { submitClaim, storeClaimHash, processClaim, resolveClaim, rejectClaim } from "./blockchain.service.js";
import { hashData, uuidToBytes32 } from "../utils/hash.js";
import { generateMonthlyBills } from "./facture.batch.services.js";
import { createAlert } from "./alerte.services.js";

export const createReclamation = async (data) => {
  const reclamation = await prisma.report.create({ data });

  await createAlert({
    meterId: data.meterId,
    userId: data.userId,
    type: "COMPLAINT",
    severity: "MEDIUM",
    message: "Nouvelle réclamation créée"
  });

  const chain = await submitClaim(data);

  const idBytes = uuidToBytes32(reclamation.id);
  await storeClaimHash(idBytes, chain.hash);

  return prisma.report.update({
    where: { id: reclamation.id },
    data: {
      hash: chain.hash,
      txHash: chain.txHash
    }
  });
};

export const getUserReclamations = (userId) => {
  return prisma.report.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });
};

export const getReclamationById = (id) => {
  return prisma.report.findUnique({
    where: { id }
  });
};

export const processReclamation = async (complaintId, action) => {
  const reclamation = await prisma.report.findUnique({
    where: { id: complaintId }
  });

  if (!reclamation) throw new Error("Réclamation introuvable");

  let status = "RESOLVED";
  let response = "";
  let finalHash = null;

  if (action === "REGENERATE_BILL" && reclamation.billId) {
    const bill = await prisma.facture.findUnique({
      where: { id: reclamation.billId }
    });

    await generateMonthlyBills(bill.meterId, bill.year, bill.month);
    response = "Facture corrigée et regénérée";

  } else if (action === "RESOLVE") {
    status = "RESOLVED";
    response = "Réclamation traitée";
    const resolveData = { status, response };
    const ch = await resolveClaim(complaintId, resolveData);
    finalHash = ch.finalHash;

  } else if (action === "REJECT") {
    status = "REJECTED";
    response = "Réclamation rejetée après analyse";
    const rejectData = { status, response };
    const ch = await rejectClaim(complaintId, rejectData);
    finalHash = ch.finalHash;
  }

  return prisma.report.update({
    where: { id: complaintId },
    data: {
      status,
      response,
      ...(finalHash && { finalHash })
    }
  });
};