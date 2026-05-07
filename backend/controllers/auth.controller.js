import { register, login } from "../services/auth.service.js";

export const registerUser = async (req, res) => {
  try {
    const data = await register(req.body);
    res.status(201).json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const data = await login(req.body);
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};