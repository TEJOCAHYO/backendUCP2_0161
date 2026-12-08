const { Op } = require('sequelize');
const { Hewan } = require('../models');

const getAllHewan = async ({ search, jenis }) => {
  const whereClause = {};

  if (jenis && jenis !== 'Semua') {
    whereClause.jenis_ternak = jenis;
  }

  if (search) {
    whereClause[Op.or] = [
      { id_tag: { [Op.like]: `%${search}%` } },
      { ras: { [Op.like]: `%${search}%` } },
      { jenis_ternak: { [Op.like]: `%${search}%` } }
    ];
  }

  const data = await Hewan.findAll({
    where: whereClause,
    order: [['createdAt', 'DESC']]
  });

  const allData = await Hewan.findAll();
  const stats = {
    total: allData.length,
    sehat: allData.filter((i) => i.status_kesehatan === 'Sehat').length,
    sakit: allData.filter((i) => i.status_kesehatan === 'Sakit').length,
    terjual: allData.filter((i) => i.status_kesehatan === 'Terjual').length,
    mati: allData.filter((i) => i.status_kesehatan === 'Mati').length,
    karantina: allData.filter((i) => i.status_kesehatan === 'Karantina').length
  };

  return { stats, data };
};

const getHewanById = async (id) => {
  const item = await Hewan.findByPk(id);
  if (!item) {
    const err = new Error('Data ternak tidak ditemukan.');
    err.statusCode = 404;
    throw err;
  }
  return item;
};

const createHewan = async (payload) => {
  const exists = await Hewan.findOne({ where: { id_tag: payload.id_tag } });
  if (exists) {
    const err = new Error(`ID Tag ${payload.id_tag} sudah digunakan.`);
    err.statusCode = 409;
    throw err;
  }
  return await Hewan.create(payload);
};

const updateHewan = async (id, payload) => {
  const item = await getHewanById(id);
  return await item.update(payload);
};

const updateStatusHewan = async (id, { status_kesehatan, harga_jual, keterangan_kejadian }) => {
  const item = await getHewanById(id);
  const validStatus = ['Sehat', 'Sakit', 'Terjual', 'Mati', 'Karantina'];

  if (!validStatus.includes(status_kesehatan)) {
    const err = new Error('Status kesehatan tidak valid.');
    err.statusCode = 400;
    throw err;
  }

  const updateData = {
    status_kesehatan,
    keterangan_kejadian: keterangan_kejadian || item.keterangan_kejadian
  };

  if (status_kesehatan === 'Terjual') {
    updateData.harga_jual = harga_jual ? parseFloat(harga_jual) : item.harga_jual;
    updateData.tanggal_keluar = new Date().toISOString().split('T')[0];
  } else if (status_kesehatan === 'Mati') {
    updateData.tanggal_keluar = new Date().toISOString().split('T')[0];
  }

  return await item.update(updateData);
};

const deleteHewan = async (id) => {
  const item = await getHewanById(id);
  await item.destroy();
  return true;
};

module.exports = {
  getAllHewan,
  getHewanById,
  createHewan,
  updateHewan,
  updateStatusHewan,
  deleteHewan
};
