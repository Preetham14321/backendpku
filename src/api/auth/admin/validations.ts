import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'

function postLogin(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			email: 'email',
			password: 'string|min:3',
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function postGoogleLogin(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			googleToken: 'string|min:10',
			googleClientId: 'string|min:10',
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function postVerifyEmail(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			email: 'email',
			otp: 'string|natural|size:4'
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function sendEmailOtp(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			email: 'email',
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function checkResetOtp(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			email: 'email',
			otp: 'string|natural|size:4'
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function resetPasswordOtp(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			email: 'email',
			otp: 'string|natural|size:4',
			password: 'string|min:3'
		}
		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const validations = {
	postLogin,
	postGoogleLogin,
	postVerifyEmail,
	sendEmailOtp,
	checkResetOtp,
	resetPasswordOtp
}

export default validations
