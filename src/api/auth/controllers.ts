import { Request, Response } from 'express'
import { User } from '../users/models'
import helpers from '../../utils/helpers'
import constants from '../../utils/constants'

async function postLogin(req: Request, res: Response) {
	try {
		let { user: username, password } = req.body
		const user = await User.findOne({
			$or: [{ email: username }, { phone: username }],
		})
		if (!user) {
			return res.status(401).json({ message: 'authentication failed' })
		}

		const hash = helpers.getHash(password)
		if (user.auth.password !== hash) {
			return res.status(401).json({ message: 'authentication failed' })
		}

		if(!user.auth.phoneVerified) {
			return res.status(403).json({message: 'Please verify your phone first'})
		}

		const token = helpers.getToken(user)
		return res.json({ token })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postGoogleLogin(req: Request, res: Response) {
	try {
		let { googleToken, googleClientId } = req.body

		const decoded = await helpers.decodeGoogleToken(googleToken, googleClientId)
		if(!decoded) {
			return res.status(401).json({message: 'authentication failed'})
		}

		const user = await User.findOne({email: decoded.email})
		if (!user) {
			return res.status(404).json({ message: 'user not found, registration required', decoded })
		}

		if(!user.auth.phoneVerified) {
			return res.status(403).json({message: 'Please verify your phone first', decoded})
		}

		const token = helpers.getToken(user)
		return res.json({ token, decoded })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postRegister(req: Request, res: Response) {
	try {
		const { name, email, phone, password } = req.body
		let user = await User.findOne({
			$or: [{ email }, { phone }],
		})
		if (user) {
			return res.status(409).json({ message: 'user already exist with this email/phone' })
		}

		const otp = helpers.getRandomOtp()
		const now = new Date()
		now.setMinutes(now.getMinutes() + constants.phoneOtpExpiry)

		user = await User.create({
			name,
			email,
			phone,
			auth: {
				password: helpers.getHash(password),
				phoneOtp: otp,
				phoneOtpExpiry: now,
			}
		})

		await helpers.sendSms(user.phone, `OTP to verify your phone is ${otp}`)

		return res.status(201).json({ message: 'user registered successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postVerifyPhone(req: Request, res: Response) {
	try {
		let { user, otp } = req.body
		user = await User.findOne({
			$or: [{ email: user }, { phone: user }],
		})
		if (!user) {
			return res.status(404).json({ message: 'user not found' })
		}
		const now = new Date()

		if(!user.auth.phoneOtpExpiry) {
			return res.status(404).json({message: 'OTP not found'})
		}

		if(user.auth.phoneOtpExpiry!.getTime() < now.getTime()) {
			return res.status(410).json({message: 'OTP expired'})
		}

		if(user.auth.phoneOtp !== otp) {
			return res.status(401).json({message: 'Verification failed'})
		}

		user.auth.phoneOtp = undefined
		user.auth.phoneOtpExpiry = undefined
		user.auth.phoneVerified = true
		await user.save()

		const token = helpers.getToken(user)
		return res.json({ message: 'Phone verified successfully', token })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function sendPhoneOtp(req: Request, res: Response) {
	try {
		let { user } = req.body
		user = await User.findOne({
			$or: [{ email: user }, { phone: user }],
		})
		if (!user) {
			return res.status(404).json({ message: 'user not found' })
		}

		const now = new Date()
		now.setMinutes(now.getMinutes() + constants.phoneOtpExpiry)
		const otp = helpers.getRandomOtp()
		user.auth.phoneOtp = otp
		user.auth.phoneOtpExpiry = now
		await user.save()

		await helpers.sendSms(user.phone, `Your OTP is ${otp}`)
		return res.json({ message: 'OTP sent successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function checkResetOtp(req: Request, res: Response) {
	try {
		let { user, otp } = req.body
		user = await User.findOne({
			$or: [{ email: user }, { phone: user }],
		})
		if (!user) {
			return res.status(404).json({ message: 'user not found' })
		}

		if (user.auth.phoneOtp !== otp) {
			return res.status(401).json({ message: 'OTP is incorrect' })
		}

		if (user.auth.phoneOtpExpiry < new Date()) {
			return res.status(410).json({ message: 'OTP expired' })
		}

		return res.json({ message: 'OTP is valid' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function resetPasswordOtp(req: Request, res: Response) {
	try {
		let { user, otp, password } = req.body
		user = await User.findOne({
			$or: [{ email: user }, { phone: user }],
		})
		if (!user) {
			return res.status(404).json({ message: 'user not found' })
		}

		if (user.auth.phoneOtp !== otp) {
			return res.status(401).json({ message: 'OTP is invalid' })
		}

		if (user.auth.phoneOtpExpiry < new Date()) {
			return res.status(410).json({ message: 'OTP expired' })
		}

		user.password = helpers.getHash(password)
		user.auth.phoneOtp = undefined
		user.auth.phoneOtpExpiry = undefined
		await user.save()

		const token = helpers.getToken(user)

		return res.json({ token, message: 'password reset successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const controllers = {
	postLogin,
	postGoogleLogin,
	postRegister,
	postVerifyPhone,
	sendPhoneOtp,
	checkResetOtp,
	resetPasswordOtp,
}

export default controllers
