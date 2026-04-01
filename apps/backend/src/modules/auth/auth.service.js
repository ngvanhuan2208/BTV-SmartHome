const bcrypt = require("bcryptjs");
const User = require("../users/user.model");
const { signAccessToken, signRefreshToken } = require("../../utils/token");

async function register(payload) {
  const exists = await User.findOne({ email: payload.email });
  if (exists) throw { status: 409, message: "Email already exists" };

  const password = await bcrypt.hash(payload.password, 10);
  const user = await User.create({ ...payload, password });
  return { user };
}

async function login(payload) {
  const user = await User.findOne({ email: payload.email });
  if (!user) throw { status: 401, message: "Invalid credentials" };

  const ok = await bcrypt.compare(payload.password, user.password);
  if (!ok) throw { status: 401, message: "Invalid credentials" };

  const tokenPayload = { sub: user._id, role: user.role, email: user.email };
  return {
    accessToken: signAccessToken(tokenPayload),
    refreshToken: signRefreshToken(tokenPayload),
    user,
  };
}

module.exports = { register, login };
