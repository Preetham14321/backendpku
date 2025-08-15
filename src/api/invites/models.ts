import { Schema, model, Document, Types } from 'mongoose'
import { IAdmin } from '../admin/models'
import helpers from '../../utils/helpers'
import { IUser } from '../users/models'

const InviteSchema = new Schema(
	{
		email: {
			type: String,
			required: true
		},
		role: {
			type: String,
			enum: ['admin', 'doctor']
		},
		admin: {
			type: Schema.Types.ObjectId,
			ref: 'Admin'
		},
		expiry: {
			type: Date,
			required: true
		},
		hash: {
			type: String,
			required: false,
			default: () => {
				const now = new Date().toISOString()
				const hash = process.env.PASSWORD_SALT
				return helpers.getHash(now + hash + Math.random().toString())
			}
		},
		status: {
			type: String,
			enum: ['pending', 'verified', 'expired'],
			default: 'pending'
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: 'Admin'
		},
		expiredAt: Date,
		verifiedAt: Date
	},
	{ versionKey: false, timestamps: true }
)

export interface IInvite extends Document {
	_id: Schema.Types.ObjectId
	email: string
	role: 'admin' | 'doctor'
	admin: IAdmin | Types.ObjectId
	expiry: Date
	status: 'pending' | 'verified' | 'expired'
	hash?: string
	user?: IUser | Types.ObjectId
	createdAt: Date
	updatedAt: Date
	expiredAt?: Date
	verifiedAt?: Date
}

export const Invite = model('Invite', InviteSchema, 'invites')
