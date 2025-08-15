import { Request, Response } from 'express'
import { Admin, IAdmin } from '../../admin/models'
import { IInvite, Invite } from '../models'
import helpers from '../../../utils/helpers'
import services from '../../../utils/services'

async function getInvites(req: Request, res: Response): Promise<any> {
	try {
		const admin = res.locals.admin as IAdmin

		let {limit = '10', page = '1'} = req.query as any
		limit = +limit
		page = +page
		const skip = (page - 1) * limit

		const query = {admin: admin._id}
		const invites = await Invite.find(query, {hash: 0}).sort({createdAt: -1}).skip(skip).limit(limit).populate({path: 'admin', select: {name: 1}}).populate({path: 'user', select: {name: 1, phone: 1}})
		for(const invite of invites) {
			await services.updateInviteExpiry(invite as unknown as IInvite)
		}
		const count = await Invite.countDocuments(query)

		return res.json({ invites, count })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getVerifyInvite(req: Request, res: Response): Promise<any> {
	try {
		const {hash} = req.query
		const invite = await Invite.findOne({hash}, {hash: 0})
		await services.updateInviteExpiry(invite as unknown as IInvite)
		if(!invite) {
			return res.status(401).json({message: 'authorization failed'})
		}

		if(invite.status === 'expired') {
			return res.status(410).json({message: 'invitation expired'})
		}

		if(invite.status === 'verified') {
			return res.status(409).json({message: 'Account already created'})
		}

		return res.json({ invite })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postInvites(req: Request, res: Response): Promise<any> {
	interface Payload {
		invites: {
			email: string
			role: 'admin' | 'doctor'
		}[]
	}
	try {
		const admin = res.locals.admin as IAdmin
		const {invites} = req.body as Payload

		const emails = invites.map(e => e.email)

		let _invites = await Invite.find({email: {$in: emails}})
		for(const e of _invites) {
			await services.updateInviteExpiry(e as unknown as IInvite)
			// if(e.status !== 'expired') {
			// 	return res.status(409).json({message: `An invite of the email (${e.email}) already exist`})
			// }
		}

		let admins = await Admin.find({email: {$in: emails}})
		if(admins.length) {
			return res.status(409).json({message: `An account of the email (${admins[0].email}) already exist`})
		}

		const expiry = new Date()
		expiry.setDate(expiry.getDate() + 10)
		for(const e of _invites) {
			await e.deleteOne()
		}
		const newInvites = await Invite.insertMany(invites.map(e => ({
			email: e.email,
			role: e.role,
			admin: admin._id,
			expiry
		})))

		for(const invite of newInvites) {
			const link = `${process.env.FRONTEND_HOST}/verify?hash=${invite.hash}`
			await helpers.sendOauthGmail(invite.email, 'Invitation from PKU Connect Team', `Hi,\nYou have an invitation from the PKU Connect team for ${invite.role === 'admin' ? 'Admin' : 'Practitioner'} role.\n\nClick on this link to continue registration: ${link}`)

			invite.hash = undefined
		}

		return res.status(201).json({ invites: newInvites })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postRegisterInvite(req: Request, res: Response): Promise<any> {
	interface Payload {
		name: string
		phone: string
		password: string
		hash: string
	}
	try {
		const {name, phone, password, hash} = req.body as Payload

		let invite = await Invite.findOne({hash})
		await services.updateInviteExpiry(invite as unknown as IInvite)
		if(!invite) {
			return res.status(401).json({message: 'Authorization failed'})
		}

		if(invite.status === 'expired') {
			return res.status(410).json({message: 'invitation expired'})
		}

		if(invite.status === 'verified') {
			return res.status(409).json({message: 'Account already created'})
		}

		let _admin = await Admin.findOne({email: invite.email})
		if(_admin) {
			return res.status(409).json({message: 'An account of this email already exist'})
		}

		const admin = await Admin.create({
			name,
			email: invite.email,
			phone,
			roles: [invite.role],
			auth: {
				password: helpers.getHash(password),
				emailVerified: true
			}
		})

		invite.status = 'verified'
		invite.verifiedAt = new Date()
		invite.hash = undefined
		invite.user = admin._id
		await invite.save()

		return res.status(201).json({ message: 'account registered successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const controllers = {
	getInvites,
	getVerifyInvite,
	postInvites,
	postRegisterInvite
}

export default controllers
