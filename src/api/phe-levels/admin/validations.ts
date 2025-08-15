import { Request, Response, NextFunction } from 'express'
import { validate } from 'super-easy-validator'

function getUserTests(req: Request, res: Response, next: NextFunction) {
	try {
		const rules = {
			userId: 'mongoid',
      limit: 'optional|string|natural',
      page: 'optional|string|natural',
		}
		const { errors } = validate(rules, {...req.params, ...req.query})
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
  getUserTests
}

export default validations
