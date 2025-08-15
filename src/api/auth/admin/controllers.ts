import { Request, Response } from 'express'
import { Admin } from '../../admin/models'
import helpers from '../../../utils/helpers'
import constants from '../../../utils/constants'

async function postLogin(req: Request, res: Response) {
	try {
		let { email, password } = req.body
		const admin = await Admin.findOne({ email })
		if (!admin) {
			return res.status(404).json({ message: 'admin not found' })
		}

		const hash = helpers.getHash(password)
		if (admin.auth.password !== hash) {
			return res.status(401).json({ message: 'authentication failed' })
		}

		if(!admin.auth.emailVerified) {
			return res.status(403).json({message: 'Please verify your email first'})
		}

    // @ts-ignore
		const token = helpers.getToken(admin)
		return res.json({ token, role: admin.roles[0] })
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

		const admin = await Admin.findOne({email: decoded.email})
		if (!admin) {
			return res.status(404).json({ message: 'user not found, registration required' })
		}

		if(!admin.auth.emailVerified) {
			return res.status(403).json({message: 'Please verify your email first'})
		}

		const token = helpers.getToken(admin)
		return res.json({ token, role: admin.roles[0] })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postVerifyEmail(req: Request, res: Response) {
	try {
		let { email, otp } = req.body
		let admin = await Admin.findOne({ email })
		if (!admin) {
			return res.status(404).json({ message: 'user not found' })
		}
		const now = new Date()

		if(!admin.auth.emailOtpExpiry || !admin.auth.emailOtp) {
			return res.status(404).json({message: 'OTP not found'})
		}

		if(admin.auth.emailOtpExpiry < now) {
			return res.status(410).json({message: 'OTP expired'})
		}

		if(admin.auth.emailOtp !== otp) {
			return res.status(401).json({message: 'Verification failed'})
		}

		admin.auth.emailOtp = undefined
		admin.auth.emailOtpExpiry = undefined
		admin.auth.emailVerified = true
		await admin.save()

		return res.json({ message: 'Email verified successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function sendEmailOtp(req: Request, res: Response) {
	try {
		let { email } = req.body
		let admin = await Admin.findOne({ email })
		if (!admin) {
			return res.status(404).json({ message: 'user not found' })
		}

		const now = new Date()
		now.setMinutes(now.getMinutes() + constants.emailOtpExpiry)
		const otp = helpers.getRandomOtp()
		admin.auth.emailOtp = otp
		admin.auth.emailOtpExpiry = now
		await admin.save()

		await helpers.sendOauthGmail(admin.email, 'Login OTP for PKU Connect', `Your OTP to login at PKU Connect is ${otp}`)
		return res.json({ message: 'OTP sent successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function checkResetOtp(req: Request, res: Response) {
	try {
		let { email, otp } = req.body
		let admin = await Admin.findOne({ email })
		if (!admin) {
			return res.status(404).json({ message: 'user not found' })
		}

		if (!admin.auth.emailOtp || !admin.auth.emailOtpExpiry) {
			return res.status(404).json({ message: 'OTP not found' })
		}

		if (admin.auth.emailOtp !== otp) {
			return res.status(401).json({ message: 'OTP is incorrect' })
		}

		if (admin.auth.emailOtpExpiry < new Date()) {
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
		let { email, otp, password } = req.body
		let admin = await Admin.findOne({ email })
		if (!admin) {
			return res.status(404).json({ message: 'user not found' })
		}

		if (!admin.auth.emailOtp || !admin.auth.emailOtpExpiry) {
			return res.status(404).json({ message: 'OTP not found' })
		}

		if (admin.auth.emailOtp !== otp) {
			return res.status(401).json({ message: 'OTP is invalid' })
		}

		if (admin.auth.emailOtpExpiry < new Date()) {
			return res.status(410).json({ message: 'OTP expired' })
		}

		admin.auth.password = helpers.getHash(password)
		admin.auth.emailOtp = undefined
		admin.auth.emailOtpExpiry = undefined
		await admin.save()

		const token = helpers.getToken(admin)

		return res.json({ token, message: 'password reset successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const controllers = {
	postLogin,
	postGoogleLogin,
	postVerifyEmail,
	sendEmailOtp,
	checkResetOtp,
	resetPasswordOtp
}

export default controllers
