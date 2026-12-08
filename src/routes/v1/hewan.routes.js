const express = require('express');
const router = express.Router();
const hewanController = require('../../controllers/hewan.controller');
const { verifyToken, authorizeRoles } = require('../../middlewares/auth.middleware');
const validate = require('../../middlewares/validate.middleware');
const { createHewanValidation, updateHewanValidation } = require('../../validations/hewan.validation');

router.get('/', verifyToken, authorizeRoles('admin', 'staff'), hewanController.getAll);
router.get('/:id', verifyToken, authorizeRoles('admin', 'staff'), hewanController.getById);
router.post('/', verifyToken, authorizeRoles('admin', 'staff'), createHewanValidation, validate, hewanController.create);
router.put('/:id', verifyToken, authorizeRoles('admin', 'staff'), updateHewanValidation, validate, hewanController.update);
router.patch('/:id/status', verifyToken, authorizeRoles('admin', 'staff'), hewanController.updateStatus);
router.delete('/:id', verifyToken, authorizeRoles('admin'), hewanController.remove);

module.exports = router;
