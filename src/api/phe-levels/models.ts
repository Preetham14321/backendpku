import { Schema, model, Document, Types } from 'mongoose'
import { IUser } from '../users/models'

const PheLevelSchema = new Schema(
	{
		phe: {
			type: Number,
			required: true,
			min: 10,
			max: 3000
		},
		mood: {
			type: String,
			enum: ['very-happy', 'happy', 'neutral', 'sad'],
			required: true,
		},
		user: {
			type: Types.ObjectId,
			required: true,
      ref: 'User'
		},
		createdAt: {
			type: Date,
			default: Date
		}
	},
	{ versionKey: false }
)

export interface IPheLevel extends Document {
	_id: Schema.Types.ObjectId
	phe: number
	mood: 'very-happy' | 'happy' | 'neutral' | 'sad'
	user: IUser | Types.ObjectId
  createdAt: Date
}

export const PheLevel = model('PheLevel', PheLevelSchema, 'phe-levels')
