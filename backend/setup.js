const fs = require("node:fs");
const path = require("node:path");
const bcrypt = require("bcryptjs");
const readline = require("node:readline");

const USERS_FILE = path.join(__dirname, "users.json");

function ask(rl, question, { defaultValue } = {}) {
  return new Promise((resolve) => {
    const suffix = defaultValue ? ` (${defaultValue})` : "";
    rl.question(`${question}${suffix}: `, (answer) => {
      const v = String(answer || "").trim();
      resolve(v || defaultValue || "");
    });
  });
}

function askPassword(prompt) {
  return new Promise((resolve) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    let password = "";

    stdout.write(`${prompt}: `);

    const onData = (buf) => {
      const str = buf.toString("utf8");

      if (str === "\r" || str === "\n") {
        stdout.write("\n");
        cleanup();
        return resolve(password);
      }

      if (str === "\u0003") {
        stdout.write("\n");
        cleanup();
        process.exit(1);
      }

      if (str === "\b" || str === "\u007f") {
        if (password.length > 0) {
          password = password.slice(0, -1);
          stdout.write("\b \b");
        }
        return;
      }

      if (str < " " || str === "\u001b") return;

      password += str;
      stdout.write("*");
    };

    function cleanup() {
      stdin.off("data", onData);
      if (stdin.isTTY) stdin.setRawMode(false);
      stdin.pause();
    }

    stdin.resume();
    if (stdin.isTTY) stdin.setRawMode(true);
    stdin.on("data", onData);
  });
}

function atomicWriteJson(filePath, data) {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  fs.renameSync(tmp, filePath);
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    console.log("\nHarshita Birthday — Initial User Setup\n");
    const username = await ask(rl, "Username", { defaultValue: "ankit" });
    const displayName = await ask(rl, "Display name (shown in UI)", { defaultValue: "Harshuu" });
    rl.close();

    const password = await askPassword("Password");
    const password2 = await askPassword("Confirm password");

    if (!password || password.length < 4) {
      throw new Error("Password must be at least 4 characters.");
    }
    if (password !== password2) {
      throw new Error("Passwords do not match.");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = {
      id: `u_${Date.now()}`,
      username,
      displayName,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    atomicWriteJson(USERS_FILE, [user]);
    console.log(`\n✅ User created in ${USERS_FILE}\n`);
    console.log("Next:");
    console.log("1) Set JWT_SECRET in your environment");
    console.log("2) Run `npm install` then `npm run dev` in backend/");
  } catch (err) {
    rl.close();
    console.error(`\n❌ Setup failed: ${err.message}\n`);
    process.exit(1);
  }
}

main();

