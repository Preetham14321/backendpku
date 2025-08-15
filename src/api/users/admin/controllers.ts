import { Request, Response } from 'express'
import { User } from '../models'
import { Admin, IAdmin } from '../../admin/models'
import {Parser} from 'json2csv'

async function getPatients(req: Request, res: Response) {
	try {
		interface Payload {
			limit: string | number
			page: string | number
		}
		let { limit = '10', page = '1' } = req.query as any as Payload
		const admin = res.locals.admin as IAdmin
		const {isAdmin} = res.locals

		limit = +limit
		page = +page

		let data: any
		if(isAdmin) {
			data = await getPatientsDataForAdmin(limit, page)
		} else {
			data = await getPatientsDataForDoctor(limit, page, admin)
		}

		return res.json({...data})
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getPatientsCsv(req: Request, res: Response) {
	try {
		const admin = res.locals.admin as IAdmin
		const {isDoctor} = res.locals

		const query: any = {}
    if(isDoctor) {
      query.doctor = admin._id
    }

    const patients = await User.find(query, { auth: 0 })
			.populate({ path: 'doctor', select: { name: 1, email: 1, phone: 1 } })
			.sort({ createdAt: -1 })

    const flattened = patients.map((p: any) => ({
			id: p._id,
			name: p.name,
			email: p.email,
			phone: p.phone,
			interests: p.interests.join('; '),
			problems: p.problems.join('; '),
			createdAt: p.createdAt,
			updatedAt: p.updatedAt,
			doctor_id: p.doctor?._id || '',
			doctor_name: p.doctor?.name || '',
			doctor_email: p.doctor?.email || '',
			doctor_phone: p.doctor?.phone || ''
		}))

    const fields = 'id,name,email,phone,interests,problems,createdAt,updatedAt,doctor_id,doctor_name,doctor_email,doctor_phone'.split(',')
		const parser = new Parser({fields})
		const csv = parser.parse(flattened)

		res.header('Content-Type', 'text/csv')
		res.attachment('patients.csv')
		res.send(csv)
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getPatientsDataForAdmin(limit: number, page: number) {
	const skip = (page - 1) * limit

  const pipeline = [
    {
      $facet: {
        metadata: [
          { $count: 'count' }
        ],
        data: [
          { $sort: { createdAt: -1 } },
          { $skip: skip },
          { $limit: limit },
          {
            $lookup: {
              from: 'admins',
              localField: 'doctor',
              foreignField: '_id',
              as: 'doctor'
            }
          },
          {
            $unwind: {
              path: '$doctor',
              preserveNullAndEmptyArrays: true
            }
          },
          {
            $lookup: {
              from: 'phe-levels',
              localField: '_id',
              foreignField: 'user',
              as: 'tests'
            }
          },
          {
            $addFields: {
              testsCount: { $size: '$tests' },
              minTestRange: { $min: '$tests.phe' },
              maxTestRange: { $max: '$tests.phe' },
              lastTestAt: { $max: '$tests.createdAt' }
            }
          },
          {
            $project: {
              _id: 1,
              createdAt: 1,
              name: 1,
              doctor: { _id: 1, name: 1 },
              tests: '$testsCount',
              minTestRange: 1,
              maxTestRange: 1,
              lastTestAt: 1
            }
          }
        ]
      }
    },
    {
      $project: {
        patients: '$data',
        count: { $ifNull: [{ $arrayElemAt: ['$metadata.count', 0] }, 0] }
      }
    }
  ]

	// @ts-ignore
  const result = await User.aggregate(pipeline)
  return result[0]
}

async function getPatientsDataForDoctor(limit: number, page: number, admin: IAdmin) {
	const skip = (page - 1) * limit

  const pipeline = [
    {
      $facet: {
        metadata: [
          { $match: { doctor: admin._id } },
          { $count: 'count' }
        ],
        data: [
          { $match: { doctor: admin._id } },
          { $sort: { createdAt: -1 } },
          { $skip: skip },
          { $limit: limit },
          {
            $lookup: {
              from: 'phe-levels',
              localField: '_id',
              foreignField: 'user',
              as: 'tests'
            }
          },
          {
            $addFields: {
              testsCount: { $size: '$tests' },
              minTestRange: { $min: '$tests.phe' },
              maxTestRange: { $max: '$tests.phe' },
              lastTestAt: { $max: '$tests.createdAt' }
            }
          },
          {
            $project: {
              _id: 1,
              createdAt: 1,
              name: 1,
              tests: '$testsCount',
              minTestRange: 1,
              maxTestRange: 1,
              lastTestAt: 1
            }
          }
        ]
      }
    },
    {
      $project: {
        patients: '$data',
        count: { $ifNull: [{ $arrayElemAt: ['$metadata.count', 0] }, 0] }
      }
    }
  ]

	// @ts-ignore
  const result = await User.aggregate(pipeline)
  return result[0]
}

async function patchPatient(req: Request, res: Response) {
  try {
    const { doctor: doctorId } = req.body
    const { patientId } = req.params

    const patient = await User.findById(patientId)
    if(!patient) {
      return res.status(404).json({message: 'patient not found'})
    }

    if(doctorId) {
      const doctor = await Admin.findById(doctorId)
      if(!doctor || !doctor.roles.includes('doctor')) {
        return res.status(404).json({message: 'doctor not found'})
      }
      patient.doctor = doctor._id
    } else {
      patient.doctor = undefined
    }
    await patient.save()

    return res.json({ message: "patient's doctor updated successfully" })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'server error' })
  }
}

const controllers = {
	getPatients,
	getPatientsCsv,
  patchPatient
}

export default controllers