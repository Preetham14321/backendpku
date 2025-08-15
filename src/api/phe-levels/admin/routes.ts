import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import auth from '../../../utils/auth'
const router = Router()

router.get('/stats', auth.authorizeAdminOrDoctor, controllers.getStats)

router.get('/tests/:userId', validations.getUserTests, auth.authorizeAdminOrDoctor, controllers.getUserTests)

module.exports = router
