import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'

function getDoctors(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			limit: 'optional|string|natural',
			page: 'optional|string|natural',
			search: 'optional|string'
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

function patchAdmin(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			password: 'optional|string|min:3',
			oldPassword: 'optional|string|min:3',
			name: 'optional|name',
			practitionerDetails: 'optional|nullable|object'
		}

		const { errors } = validate(rules, req.body)
		if (errors) {
			return res.status(400).json({ message: errors[0] })
		}

		if(req.body.practitionerDetails) {
			const rules = {
				size: 'string|min:1|field:practitionerDetails.size',
				country: 'string|min:2|field:practitionerDetails.country',
				actions: 'arrayof:enums:research,patient-management|field:practitionerDetails.actions',
				specialty: 'string|min:2|field:practitionerDetails.specialty',
			}

			const { errors } = validate(rules, req.body.practitionerDetails)
			if (errors) {
				return res.status(400).json({ message: errors[0] })
			}
		}

		if(req.body.password && !req.body.oldPassword) {
			return res.status(400).json({message: 'oldPassword is also required'})
		}

		return next()
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const validations = {
	getDoctors,
  patchAdmin
}

export default validations
