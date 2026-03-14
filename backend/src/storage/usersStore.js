const fs = require("node:fs");
const path = require("node:path");

const USERS_FILE = path.join(__dirname, "..", "..", "users.json");

function safeParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function readUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  const raw = fs.readFileSync(USERS_FILE, "utf8");
  const parsed = safeParseJson(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function writeUsers(users) {
  const tmpPath = `${USERS_FILE}.tmp`;
  fs.writeFileSync(tmpPath, `${JSON.stringify(users, null, 2)}\n`, "utf8");
  fs.renameSync(tmpPath, USERS_FILE);
}

function findUserByUsername(username) {
  const users = readUsers();
  return (
    users.find((u) => (u.username || "").toLowerCase() === String(username).toLowerCase()) || null
  );
}

module.exports = {
  USERS_FILE,
  readUsers,
  writeUsers,
  findUserByUsername
};

