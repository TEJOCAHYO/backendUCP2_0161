const { body } = require('express-validator');

const createHewanValidation = [
  body('id_tag').trim().notEmpty().withMessage('ID Tag wajib diisi'),
  body('jenis_ternak').trim().notEmpty().withMessage('Jenis ternak wajib diisi'),
  body('ras').trim().notEmpty().withMessage('Ras wajib diisi'),
  body('tanggal_lahir').trim().notEmpty().withMessage('Tanggal lahir wajib diisi'),
  body('berat').isFloat({ gt: 0 }).withMessage('Berat harus angka lebih dari 0')
];

const updateHewanValidation = [
  body('berat').optional().isFloat({ gt: 0 }).withMessage('Berat harus angka lebih dari 0')
];

module.exports = { createHewanValidation, updateHewanValidation };
