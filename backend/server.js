import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import jsonServer from "json-server";

const PORT = process.env.PORT ?? 3000;
const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret";

const app = express();
app.use(cors());
app.use(express.json());

const router = jsonServer.router("db.json");
const db = router.db;

// --- HELPERS ---
function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "2h" }
  );
}

function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ message: "No autorizado" });
  const token = header.slice("Bearer ".length);
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Sesión expirada" });
  }
}

// --- AUTH ENDPOINTS (CON /auth/ PARA TU FRONTEND) ---

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = db.get("users").find({ email }).value();
  
  if (!user || !user.passwordHash) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

  const token = signToken(user);
  return res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

app.post("/auth/register", async (req, res) => {
  const { email, password, name } = req.body ?? {};
  if (!email || !password || !name) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  const exists = db.get("users").find({ email }).value();
  if (exists) return res.status(409).json({ message: "El email ya existe" });

  const passwordHash = await bcrypt.hash(password, 10);
  const users = db.get("users");
  const nextId = (users.maxBy("id").value()?.id ?? 0) + 1;

  const newUser = { id: nextId, email, name, passwordHash };
  users.push(newUser).write();
  return res.status(201).json(newUser);
});

// --- SESIONES ---
app.get("/sessions", authRequired, (req, res) => {
  const userId = Number(req.user.sub);
  const sessions = db.get("sessions").filter({ userId }).value();
  return res.json(sessions);
});

const middlewares = jsonServer.defaults();
app.use(middlewares);
app.use(router);

app.listen(PORT, () => {
  console.log(`✅ Servidor sincronizado en http://localhost:${PORT}`);
});