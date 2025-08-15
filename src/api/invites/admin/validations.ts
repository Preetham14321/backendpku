import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'

function getInvites(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
      limit: 'optional|string|natural',
      page: 'optional|string|natural',
		}
		const { errors } = validate(rules, req.query)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function getVerifyInvite(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
      hash: 'string|min:10'
		}
		const { errors } = validate(rules, req.query)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function postInvites(req: Request, res: Response, next: NextFunction) {
	try {
		const { errors } = validate({invites: 'arrayof:object|min:1'}, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}

		const rules = {
			invites: [
				{
					email: 'email',
					role: 'enums:admin,doctor'
				}
			]
		}
		const { errors: _errors } = validate(rules, req.body)
		if (_errors) {
			return res.status(400).json({ message: _errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function postRegisterInvite(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			name: 'name',
			phone: 'string|min:10|max:18',
      password: 'string|min:3|max:15',
			hash: 'string|min:10'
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
	getInvites,
	getVerifyInvite,
	postInvites,
	postRegisterInvite
}

export default validations
