import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'
import { IUser } from './models'

function patchUser(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			password: 'optional|string|min:3',
			oldPassword: 'optional|string|min:3',
			email: 'optional|email',
			forOthers: 'optional|boolean',
			diagnosed: 'optional|string',
			age: 'optional|string',
			medications: 'optional|arrayof:string|arrayof:min:1',
			reminder: 'optional|enums:daily,weekly,monthly',
			targetPheRange: 'optional|arrayof:natural|size:2',
			targetPheRangeUnit: 'optional|string',
			notifications: 'optional|arrayof:enums:email,phone,push',
			interests: 'optional|arrayof:string|arrayof:min:3',
			problems: 'optional|arrayof:string|arrayof:min:3',
			fcmToken: 'optional|string|min:10',
			deviceId: 'optional|string|min:3',
		}

		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}

		const {password, oldPassword} = req.body
		if(password && !oldPassword) {
			return res.status(400).json({message: 'oldPassword is also required'})
		}

		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function putProfilePhoto(req: Request, res: Response, next: NextFunction) {
	try {
		if (!req.file) {
			return res.status(400).json({ message: 'photo is required' })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const validations = {
	patchUser,
	putProfilePhoto
}

export default validations
