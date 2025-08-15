import { Schema, model, Document, Types } from 'mongoose'

const PractitionerDetailSchema = new Schema(
	{
		size: {
			type: String,
			required: true,
		},
		country: {
			type: String,
			required: true,
		},
		actions: {
			type: [String],
			enum: ['research', 'patient-management']
		},
		specialty: {
			type: String,
			required: true,
		},
	},
	{ versionKey: false, _id: false }
)

const AdminAuthSchema = new Schema(
	{
		password: {
			type: String,
			required: true,
		},
		emailOtp: String,
		emailOtpExpiry: Date,
		emailVerified: Boolean
	},
	{ versionKey: false, _id: false }
)

export interface IAdminAuth {
	password: string
	emailOtp?: string
	emailOtpExpiry?: Date
	emailVerified?: boolean
}

export interface IPractitionerDetail {
	size: string
	country: string
	actions: ('research' | 'patient-management')[]
	specialty: string
}

const AdminSchema = new Schema(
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
		},
		auth: {
			type: AdminAuthSchema,
			required: true
		},
		roles: {
			type: [String],
			enum: ['admin', 'doctor'],
			required: true
		},
		practitionerDetails: PractitionerDetailSchema
	},
	{ versionKey: false, timestamps: true }
)

export interface IAdmin extends Document {
	_id: Types.ObjectId
	name: string
	email: string
	phone: string
	auth: IAdminAuth
	roles: ('admin' | 'doctor')[]
	practitionerDetails?: IPractitionerDetail
	createdAt: Date
	updatedAt: Date
}

export const Admin = model('Admin', AdminSchema, 'admins')
