const hewanService = require('../services/hewan.service');

exports.getAll = async (req, res, next) => {
  try {
    const { stats, data } = await hewanService.getAllHewan(req.query);
    return res.status(200).json({ status: true, message: 'Data berhasil diambil', stats, data });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const data = await hewanService.getHewanById(req.params.id);
    return res.status(200).json({ status: true, message: 'Detail ditemukan', data });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const data = await hewanService.createHewan(req.body);
    return res.status(201).json({ status: true, message: 'Data ternak berhasil ditambahkan', data });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await hewanService.updateHewan(req.params.id, req.body);
    return res.status(200).json({ status: true, message: 'Data ternak berhasil diperbarui', data });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const data = await hewanService.updateStatusHewan(req.params.id, req.body);
    return res.status(200).json({ status: true, message: `Status ternak diubah menjadi ${data.status_kesehatan}`, data });
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await hewanService.deleteHewan(req.params.id);
    return res.status(200).json({ status: true, message: 'Data ternak berhasil dihapus' });
  } catch (error) {
    next(error);
  }
};
