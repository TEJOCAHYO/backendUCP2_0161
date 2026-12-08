const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Account } = require('../models');
require('dotenv').config();

const registerUser = async ({ nama, email, password, role }) => {
  const existing = await Account.findOne({ where: { email } });
  if (existing) {
    const err = new Error('Email sudah terdaftar.');
    err.statusCode = 409;
    throw err;
  }

  const normalizedRole = role ? role.toString().trim().toLowerCase() : 'admin';
  const validRole = ['admin', 'staff'].includes(normalizedRole) ? normalizedRole : 'admin';

  const hashedPassword = await bcrypt.hash(password, 10);
  const account = await Account.create({
    nama,
    email,
    password: hashedPassword,
    role: validRole
  });

  return { id: account.id, nama: account.nama, email: account.email, role: account.role };
};

const loginUser = async ({ email, password }) => {
  const account = await Account.findOne({ where: { email } });
  if (!account) {
    const err = new Error('Email atau password salah.');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, account.password);
  if (!isMatch) {
    const err = new Error('Email atau password salah.');
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: account.id, email: account.email, role: account.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  return {
    token,
    user: { id: account.id, nama: account.nama, email: account.email, role: account.role }
  };
};

module.exports = { registerUser, loginUser };