const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const { findUserByUsername, readUsers } = require("./src/storage/usersStore");
const { signToken } = require("./src/auth/jwt");
const { authRequired } = require("./src/middleware/auth");

const app = express();

app.use(express.json({ limit: "64kb" }));
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/login", async (req, res, next) => {
  try {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ error: "username and password are required." });
    }

    const user = findUserByUsername(String(username));
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    const ok = await bcrypt.compare(String(password), String(user.passwordHash || ""));
    if (!ok) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    const safeUser = {
      id: user.id,
      username: user.username,
      displayName: user.displayName || "Harshuu",
      createdAt: user.createdAt
    };

    const token = signToken({ sub: user.id, username: user.username, displayName: safeUser.displayName });
    return res.json({ token, user: safeUser });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/me", authRequired, (req, res) => {
  const decoded = req.user || {};
  const users = readUsers();
  const match = users.find((u) => u.id === decoded.sub) || null;

  if (!match) return res.status(401).json({ error: "User not found." });

  return res.json({
    user: {
      id: match.id,
      username: match.username,
      displayName: match.displayName || decoded.displayName || "Harshuu",
      createdAt: match.createdAt
    }
  });
});

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${port}`);
});

