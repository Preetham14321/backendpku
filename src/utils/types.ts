import { Types } from 'mongoose'

export type Role = 'admin' | 'doctor'

export interface Secure {
  _id: Types.ObjectId
  email: string
  phone: string
  auth: {
    password: string
  }
}
