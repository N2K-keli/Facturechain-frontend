import prisma from "../utils/prisma.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/token.utils.js";

export const register = async ({ name, email, password, role }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error("Email déjà utilisé");

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      address: email, // placeholder until wallet is linked
      nonce: Math.floor(Math.random() * 1000000).toString(),
      role: role || "ABONNE"
    }
  });

  const token = generateToken(user);
  return { user, token };
};

export const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Utilisateur introuvable");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Mot de passe incorrect");

  const token = generateToken(user);
  return { user, token };
};