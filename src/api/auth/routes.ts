import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
const router = Router()

router.post('/login', validations.postLogin, controllers.postLogin)

router.post('/google-login', validations.postGoogleLogin, controllers.postGoogleLogin)

router.post('/register', validations.postRegister, controllers.postRegister)

router.post('/verify-phone', validations.postVerifyPhone, controllers.postVerifyPhone)

router.post('/send-phone-otp', validations.sendPhoneOtp, controllers.sendPhoneOtp)

router.post('/check-reset-otp', validations.checkResetOtp, controllers.checkResetOtp)

router.post('/reset-password-otp', validations.resetPasswordOtp, controllers.resetPasswordOtp)

// router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }))

// router.get(
// 	'/google/callback',
// 	passport.authenticate('google', {
// 		failureRedirect: '/login.html',
// 		// successRedirect: '/login.html?success=true',
// 	}),
//   controllers.getGoogleCallback
// )

// router.get('/check-google-token', controllers.getCheckGoogleToken)

module.exports = router
