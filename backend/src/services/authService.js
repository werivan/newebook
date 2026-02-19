const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("./prismaClient");
const DEFAULT_EBOOK_IDS = [
  "11111111-1111-1111-1111-111111111111",
  "33333333-3333-3333-3333-333333333333",
];

async function register({ email, password, display_name }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const err = new Error("Email already in use");
    err.status = 409;
    throw err;
  }

  const password_hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password_hash,
      display_name,
    },
  });

  for (const ebookId of DEFAULT_EBOOK_IDS) {
    const ebook = await prisma.ebook.findUnique({
      where: { id: ebookId },
      select: { id: true },
    });

    if (!ebook) continue;

    await prisma.userEbook.upsert({
      where: {
        user_id_ebook_id: {
          user_id: user.id,
          ebook_id: ebookId,
        },
      },
      update: {},
      create: {
        user_id: user.id,
        ebook_id: ebookId,
      },
    });
  }

  return {
    id: user.id,
    email: user.email,
    display_name: user.display_name,
    role: user.role,
    created_at: user.created_at,
  };
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      display_name: user.display_name,
      role: user.role,
      created_at: user.created_at,
    },
  };
}

module.exports = { register, login };
