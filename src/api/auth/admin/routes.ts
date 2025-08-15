import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
const router = Router()

router.post('/login', validations.postLogin, controllers.postLogin)

router.post('/google-login', validations.postGoogleLogin, controllers.postGoogleLogin)

router.post('/verify-email', validations.postVerifyEmail, controllers.postVerifyEmail)

router.post('/send-email-otp', validations.sendEmailOtp, controllers.sendEmailOtp)

router.post('/check-reset-otp', validations.checkResetOtp, controllers.checkResetOtp)

router.post('/reset-password-otp', validations.resetPasswordOtp, controllers.resetPasswordOtp)

module.exports = router
