const { z } = require("zod");
const authService = require("./auth.service");

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2).optional(),
});

async function register(req, res, next) {
  try {
    const body = authSchema.extend({ fullName: z.string().min(2) }).parse(req.body);
    const data = await authService.register(body);
    res.status(201).json(data);
  } catch (e) {
    next(e);
  }
}

async function login(req, res, next) {
  try {
    const body = authSchema.parse(req.body);
    const data = await authService.login(body);
    res.json(data);
  } catch (e) {
    next(e);
  }
}

module.exports = { register, login };
