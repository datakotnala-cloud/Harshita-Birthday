const jwt = require("jsonwebtoken");

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET. Set JWT_SECRET in your environment.");
  }
  return secret;
}

function signToken(payload, options = {}) {
  const secret = getJwtSecret();
  return jwt.sign(payload, secret, { expiresIn: "7d", ...options });
}

function verifyToken(token) {
  const secret = getJwtSecret();
  return jwt.verify(token, secret);
}

module.exports = { signToken, verifyToken };

