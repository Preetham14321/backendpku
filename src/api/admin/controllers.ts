import { Request, Response } from 'express'
import { IAdmin, Admin } from './models'
import helpers from '../../utils/helpers'

async function getProfile(req: Request, res: Response) {
  try {
    let admin = res.locals.admin as IAdmin

    // @ts-ignore
    admin.auth = undefined

    return res.json({ user: admin })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'server error' })
  }
}

async function getDoctors(req: Request, res: Response) {
  interface Payload {
    limit: string | number
    page: string | number
    search: string
  }
  try {
    let {limit = '10', page = '1', search = ''} = req.query as unknown as Payload
    limit = +limit
    page = +page
    const skip = (page - 1) * limit

    const query = {name: RegExp(search, 'i'), roles: 'doctor'}
    const doctors = await Admin.find(query, {auth: 0}).sort({createdAt: -1}).skip(skip).limit(limit)
    const count = await Admin.countDocuments(query)

    return res.json({ doctors, count })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'server error' })
  }
}

async function patchAdmin(req: Request, res: Response) {
  try {
    const { password, oldPassword, name, practitionerDetails } = req.body
    let admin = res.locals.admin as IAdmin
    const isDoctor = res.locals.isDoctor as boolean

    if(practitionerDetails && !isDoctor) {
      return res.status(403).json({message: 'only doctors can have practitioner details'})
    }

    let token
    if(password && oldPassword) {
      if(admin.auth.password !== helpers.getHash(oldPassword)) {
        return res.status(401).json({message: 'Old password is incorrect'})
      }
      admin.auth.password = helpers.getHash(password)
      token = helpers.getToken(admin)
    }
    admin.name = name ?? admin.name
    admin.practitionerDetails = practitionerDetails ?? admin.practitionerDetails
    if(practitionerDetails === null) {
      admin.practitionerDetails = undefined
    }
    await admin.save()

    return res.json({ token, message: 'user updated successfully' })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'server error' })
  }
}

const controllers = {
  getProfile,
  getDoctors,
  patchAdmin,
}

export default controllers
