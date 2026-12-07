const express = require('express')
const equipmentController = require('../controllers/equipment.controller')
const { authenticate, restrictTo } = require('../middlewares/auth.middleware')

const router = express.Router()
router.use(authenticate),

router.get('/', equipmentController.getAll)
router.get('/:id', equipmentController.getById)



router.use(restrictTo('ADMIN','MANAGER'));
router.post('/', equipmentController.create)
router.patch('/:id', equipmentController.update)
router.delete('/:id', equipmentController.disable)
router.patch('/:id/status', equipmentController.setStatus)

module.exports = router
