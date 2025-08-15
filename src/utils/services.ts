import { Admin } from '../api/admin/models'
import { IInvite } from '../api/invites/models'
import helpers from './helpers'

async function createAdmin(name: string, email: string, phone: string, password: string) {
	const hash = helpers.getHash(password)
	const admin = await Admin.create({
		name,
		email,
		phone,
		auth: { password: hash },
		roles: ['admin']
	})
	console.log(admin)
}

// createAdmin('Test Admin', 'test@gmail.com', '+12345678902', '123')

async function updateInviteExpiry(invite: IInvite) {
	try {
		if(invite && invite.status === 'pending' && invite.expiry < new Date()) {
			invite.status = 'expired'
			invite.expiredAt = new Date()
			await invite.save()
		}
	} catch (error) {
		console.log(error)
	}
}

const services = {
	createAdmin,
	updateInviteExpiry
}

export default services
