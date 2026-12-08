const { body } = require('express-validator');

const registerValidation = [
  body('nama').trim().notEmpty().withMessage('Nama wajib diisi'),
  body('email').isEmail().withMessage('Format email tidak valid').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
  body('role')
    .optional()
    .trim()
    .toLowerCase()
    .isIn(['admin', 'staff'])
    .withMessage('Role harus berupa admin atau staff')
];

const loginValidation = [
  body('email').isEmail().withMessage('Format email tidak valid').normalizeEmail(),
  body('password').notEmpty().withMessage('Password wajib diisi')
];

module.exports = { registerValidation, loginValidation };