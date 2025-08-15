import { Schema, model, Document, ObjectId, Types } from 'mongoose'

const AuthSchema = new Schema(
	{
		password: {
			type: String,
			required: true,
		},
    phoneOtp: String,
		phoneOtpExpiry: Date,
		phoneVerified: Boolean
	},
	{ versionKey: false, _id: false }
)

export interface IAuth {
  password: string
  phoneOtp?: string
  phoneOtpExpiry?: Date
	phoneVerified?: boolean
}

const UserSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
      trim: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			match: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
		},
		phone: {
			type: String,
			required: true,
			unique: true,
		},
		auth: {
			type: AuthSchema,
			required: true,
		},
		interests: {
			type: [String],
			default: []
		},
		problems: {
			type: [String],
			default: []
		},
    photo: String,
		forOthers: Boolean,
		diagnosed: String,
		age: String,
		medications: {
			type: [String],
			default: []
		},
		reminder: {
			type: String,
			enum: ['daily', 'weekly', 'monthly']
		},
		doctor: {
			type: Schema.Types.ObjectId,
			ref: 'Admin'
		},
		notifications: {
			type: [String],
			enum: ['email', 'phone', 'push'],
			default: ['email', 'phone', 'push']
		},
		targetPheRange: {
			type: [Number],
			default: [120, 600]
		},
		targetPheRangeUnit: {
			type: String,
			default: 'µmol/L'
		},
		fcmToken: String,
		deviceId: String
	},
	{ versionKey: false, timestamps: true }
)

export interface IUser extends Document {
	_id: Types.ObjectId
	name: string
	email: string
	phone: string
	auth: IAuth
	interests: string[],
	problems: string[],
  photo?: string
	doctor?: Types.ObjectId
	forOthers?: boolean
	reminder?: 'daily' | 'weekly' | 'monthly'
	diagnosed?: string
	age?: string
	medications: string[]
	targetPheRange: number[]
	targetPheRangeUnit: string
	notifications: ('email' | 'phone' | 'push')[]
	fcmToken?: string
	deviceId?: string
	createdAt: Date
  updatedAt: Date
}

export const User = model('User', UserSchema, 'users')
