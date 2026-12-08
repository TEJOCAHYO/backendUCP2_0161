const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      status: false,
      message: 'Akses ditolak! Token autentikasi tidak ditemukan.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      status: false,
      message: 'Token tidak valid atau sudah kedaluwarsa.'
    });
  }
};

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user?.role?.toLowerCase();
    const normalizedAllowedRoles = allowedRoles.map((role) => role.toLowerCase());

    if (!userRole || !normalizedAllowedRoles.includes(userRole)) {
      return res.status(403).json({
        status: false,
        message: 'Forbidden! Role Anda tidak memiliki izin untuk aksi ini.'
      });
    }
    next();
  };
};

module.exports = { verifyToken, authorizeRoles };
