const authService = require('../services/auth.service');

exports.register = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body);
    return res.status(201).json({ status: true, message: 'Registrasi berhasil', data });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    return res.status(200).json({
      status: true,
      message: 'Login berhasil',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    next(error);
  }
};