import http from "http";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import anomalieRoutes from "./routes/anomalie.routes.js";
import consommationRoutes from "./routes/consommation.routes.js";
import factureRoutes from "./routes/facture.routes.js";
import simulationRoutes from "./routes/simulationRoutes.js";
import testimonialRoutes from "./routes/testimonial.routes.js";
import reportRoutes from "./routes/report.routes.js";
import verifyRoutes from "./routes/verification.routes.js";
import meterRoutes from "./routes/meter.routes.js";
import authRoutes from "./routes/wallet.auth.routes.js";

import { initSocket } from "./socket/socket.js";
import { startBilling } from "./cron/facture.cron.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/consommations", consommationRoutes);
app.use("/api/factures", factureRoutes);
app.use("/api/simulation", simulationRoutes);
app.use("/api/verify", verifyRoutes);
app.use("/api/meters", meterRoutes);

app.get("/api", (req, res) => {
  res.send("FactureChain API running 🚀");
});

const server = http.createServer(app);
const io = initSocket(server);

export { io };

startBilling();

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});