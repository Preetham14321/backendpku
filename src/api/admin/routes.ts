import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import auth from '../../utils/auth'
const router = Router()

router.get('/', auth.authorizeAdminOrDoctor, controllers.getProfile)

router.get('/doctors', validations.getDoctors, auth.authorizeAdmin, controllers.getDoctors)

router.patch('/', validations.patchAdmin, auth.authorizeAdminOrDoctor, controllers.patchAdmin)

module.exports = router
