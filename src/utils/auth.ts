import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import { User } from '../api/users/models'
import { Admin } from '../api/admin/models'

interface UserPayload {
	_id: string
	hash: string
}

async function authorizeUser(req: Request, res: Response, next: NextFunction) {
	try {
		const { authorization } = req.headers
		if (!authorization) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (!authorization.startsWith('Bearer ')) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		const token = authorization.substring('Bearer '.length)
		const { _id, hash } = jwt.verify(token, process.env.JWT_SECRET!) as UserPayload
		const user = await User.findById(_id)
		if (!user) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (user.auth.password.slice(-10) !== hash) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if(!user.auth.phoneVerified) {
			return res.status(403).json({ message: 'Please verify your phone first' })
		}
		res.locals.user = user
		return next()
	} catch (error) {
		console.log(error)
		return res.status(401).json({ message: 'authorization failed' })
	}
}

interface AdminPayload {
	_id: string
	hash: string
}

async function authorizeAdmin(req: Request, res: Response, next: NextFunction) {
	try {
		const { authorization } = req.headers
		if (!authorization) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (!authorization.startsWith('Bearer ')) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		const token = authorization.substring('Bearer '.length)
		const { _id, hash } = jwt.verify(token, process.env.JWT_SECRET!) as AdminPayload
		const admin = await Admin.findById(_id)
		if (!admin) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (admin.auth.password.slice(-10) !== hash) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if(!admin.roles.includes('admin')) {
			return res.status(403).json({ message: 'permission denied' })
		}
		if(!admin.auth.emailVerified) {
			return res.status(403).json({ message: 'permission denied, please verify your email first' })
		}
		res.locals.isAdmin = true
		res.locals.admin = admin
		return next()
	} catch (error) {
		console.log(error)
		return res.status(401).json({ message: 'authorization failed' })
	}
}

async function authorizeDoctor(req: Request, res: Response, next: NextFunction) {
	try {
		const { authorization } = req.headers
		if (!authorization) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (!authorization.startsWith('Bearer ')) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		const token = authorization.substring('Bearer '.length)
		const { _id, hash } = jwt.verify(token, process.env.JWT_SECRET!) as AdminPayload
		const admin = await Admin.findById(_id)
		if (!admin) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (admin.auth.password.slice(-10) !== hash) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if(!admin.roles.includes('doctor')) {
			return res.status(403).json({ message: 'permission denied' })
		}
		if(!admin.auth.emailVerified) {
			return res.status(403).json({ message: 'permission denied, please verify your email first' })
		}
		res.locals.isDoctor = true
		res.locals.admin = admin
		return next()
	} catch (error) {
		console.log(error)
		return res.status(401).json({ message: 'authorization failed' })
	}
}

async function authorizeAdminOrDoctor(req: Request, res: Response, next: NextFunction) {
	try {
		const { authorization } = req.headers
		if (!authorization) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (!authorization.startsWith('Bearer ')) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		const token = authorization.substring('Bearer '.length)
		const { _id, hash } = jwt.verify(token, process.env.JWT_SECRET!) as AdminPayload
		const admin = await Admin.findById(_id)
		if (!admin) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if (admin.auth.password.slice(-10) !== hash) {
			return res.status(401).json({ message: 'authorization failed' })
		}
		if(!admin.auth.emailVerified) {
			return res.status(403).json({ message: 'permission denied, please verify your email first' })
		}
		res.locals.isAdmin = admin.roles.includes('admin')
		res.locals.isDoctor = admin.roles.includes('doctor')
		res.locals.admin = admin
		return next()
	} catch (error) {
		console.log(error)
		return res.status(401).json({ message: 'authorization failed' })
	}
}

const auth = {
	authorizeUser,
	authorizeAdmin,
	authorizeDoctor,
	authorizeAdminOrDoctor
}

export default auth
