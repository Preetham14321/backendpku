import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'

function postPheLevel(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			phe: 'positive|min:10|max:3000',
			mood: 'string|enums:very-happy,happy,neutral,sad',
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

function postPheLevelByDevice(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			phe: 'positive|min:10|max:3000',
			mood: 'string|enums:very-happy,happy,neutral,sad',
			deviceId: 'optional|string|min:3'
		}
		const { errors } = validate(rules, {...req.body, ...req.params})
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}
		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

function getVitals(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
      period: 'string|enums:day,week,month,half-year,year'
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

const validations = {
	postPheLevel,
	postPheLevelByDevice,
  getVitals,
}

export default validations
