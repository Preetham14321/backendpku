import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import auth from '../../../utils/auth'
const router = Router()

router.get('/verify', validations.getVerifyInvite, controllers.getVerifyInvite)

router.post('/register', validations.postRegisterInvite, controllers.postRegisterInvite)

router.get('/', validations.getInvites, auth.authorizeAdmin, controllers.getInvites)

router.post('/', validations.postInvites, auth.authorizeAdmin, controllers.postInvites)

module.exports = router
