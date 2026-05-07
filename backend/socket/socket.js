import { Server } from "socket.io";
import { getUserByAddress } from "../services/user.services.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || "http://localhost:5173" }
  });

  io.on("connection", (socket) => {
    console.log("Client connecté:", socket.id);

    socket.on("joinWallet", async ({ address }) => {
      try {
        const user = await getUserByAddress(address);

        if (!user) return;

        user.meters.forEach((meter) => {
          socket.join(`meter_${meter.id}`);
        });

        console.log("Rooms rejointes :", user.meters.length);
      } catch (err) {
        console.error("joinWallet error:", err.message);
      }
    });

    socket.on("disconnect", () => {
      console.log("Client déconnecté:", socket.id);
    });
  });

  return io;
};