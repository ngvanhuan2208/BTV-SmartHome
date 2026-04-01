const jwt = require("jsonwebtoken");
const { accessSecret, refreshSecret } = require("../config/env");

function signAccessToken(payload) {
  return jwt.sign(payload, accessSecret, { expiresIn: "15m" });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, refreshSecret, { expiresIn: "7d" });
}

module.exports = { signAccessToken, signRefreshToken };
