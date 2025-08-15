import { Request, Response } from 'express'
import { IAdmin } from '../../admin/models'
import { User } from '../../users/models'
import { PheLevel } from '../models'

const boundaries = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640, 680, 720, 760, 800, 840, 880, 920, 960, 1000, 1040, 1080, 1120, 1160, 1200, 1240, 1280, 1320, 1360, 1400, 1440, 1480, 1520, 1560, 1600, 1640, 1680, 1720, 1760, 1800, 1840, 1880, 1920, 1960, 2000, 2040, 2080, 2120, 2160, 2200, 2240, 2280, 2320, 2360, 2400, 2440, 2480, 2520, 2560, 2600, 2640, 2680, 2720, 2760, 2800, 2840, 2880, 2920, 2960, 3001]

async function getStats(req: Request, res: Response): Promise<any> {
	try {
		const admin = res.locals.admin as IAdmin
		const { isAdmin } = res.locals

		let stats: any
		if (isAdmin) {
			stats = await getAdminStatsData(admin)
		} else {
			stats = await getDoctorStatsData(admin)
		}

		return res.json({ stats })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getAdminStatsData(admin: IAdmin) {
	const now = new Date()

	// Week ranges
	const startOfThisWeek = new Date(now)
	startOfThisWeek.setHours(0, 0, 0, 0)
	startOfThisWeek.setDate(startOfThisWeek.getDate() - startOfThisWeek.getDay() + 1)

	const startOfLastWeek = new Date(startOfThisWeek)
	startOfLastWeek.setDate(startOfThisWeek.getDate() - 7)

	const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
	const eightWeeksAgo = new Date(new Date().setDate(now.getDate() - 56))

	// 1. USER-RELATED DATA
	const userStats = await User.aggregate([
		{
			$facet: {
				totalPatients: [{ $count: 'count' }],
				activePatients: [
					{
						$lookup: {
							from: 'phe-levels',
							localField: '_id',
							foreignField: 'user',
							as: 'pheLevels'
						}
					},
					{
						$addFields: {
							lastTestDate: { $max: '$pheLevels.createdAt' }
						}
					},
					{
						$match: {
							lastTestDate: { $gte: sevenDaysAgo }
						}
					},
					{ $count: 'count' }
				],
				patientsJoinedPerMonth: [
					{
						$group: {
							_id: {
								year: { $year: '$createdAt' },
								month: { $month: '$createdAt' }
							},
							count: { $sum: 1 }
						}
					},
					{
						$sort: {
							'_id.year': 1,
							'_id.month': 1
						}
					}
				]
			}
		}
	])

	const userResult = userStats[0] || {}

	const totalPatients = userResult.totalPatients?.[0]?.count || 0
	const activePatients = userResult.activePatients?.[0]?.count || 0
	const patientsJoinedPerMonth = userResult.patientsJoinedPerMonth || []

	// 2. PHE-LEVEL-RELATED DATA
	const pheStats = await PheLevel.aggregate([
		{
			$facet: {
				testsThisWeek: [
					{
						$match: {
							createdAt: { $gte: startOfThisWeek, $lte: now }
						}
					},
					{ $count: 'count' }
				],
				testsLastWeek: [
					{
						$match: {
							createdAt: { $gte: startOfLastWeek, $lt: startOfThisWeek }
						}
					},
					{ $count: 'count' }
				],
				testsLast8Weeks: [
					{
						$match: {
							createdAt: { $gte: eightWeeksAgo, $lte: now }
						}
					},
					{
						$group: {
							_id: {
								week: { $isoWeek: '$createdAt' },
								year: { $isoWeekYear: '$createdAt' }
							},
							total: { $sum: 1 }
						}
					},
					{
						$group: {
							_id: null,
							avg: { $avg: '$total' }
						}
					}
				],
				pheAverageRange: [
					{
						$bucket: {
							groupBy: '$phe',
							boundaries,
							default: 'unknown',
							output: { count: { $sum: 1 } }
						}
					}
				]
			}
		}
	])

	const pheResult = pheStats[0] || {}

	const testsThisWeek = pheResult.testsThisWeek?.[0]?.count || 0
	const testsLastWeek = pheResult.testsLastWeek?.[0]?.count || 0
	const averageTestsPerWeek = pheResult.testsLast8Weeks?.[0]?.avg || 0
	const pheAverageRange = pheResult.pheAverageRange || []

	// Calculations
	const testsChangePercent = testsLastWeek === 0 ? 100 : ((testsThisWeek - testsLastWeek) / testsLastWeek) * 100

	const avgChangePercent =
		averageTestsPerWeek === 0 ? 100 : ((testsThisWeek - averageTestsPerWeek) / averageTestsPerWeek) * 100

	return {
		totalPatients,
		activePatients,
		testsThisWeek,
		testsLastWeek,
		averageTestsPerWeek,
		testsChangePercent,
		avgChangePercent,
		pheAverageRange,
		patientsJoinedPerMonth
	}
}

async function getDoctorStatsData(admin: IAdmin) {
	const now = new Date()

	const startOfThisWeek = new Date(now)
	startOfThisWeek.setHours(0, 0, 0, 0)
	startOfThisWeek.setDate(startOfThisWeek.getDate() - startOfThisWeek.getDay() + 1)

	const startOfLastWeek = new Date(startOfThisWeek)
	startOfLastWeek.setDate(startOfThisWeek.getDate() - 7)

	const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
	const eightWeeksAgo = new Date(new Date().setDate(now.getDate() - 56))

	// 1. USER-RELATED DATA (only for users of this doctor)
	const userStats = await User.aggregate([
		{
			$match: { doctor: admin._id } // <== Filter by doctor
		},
		{
			$facet: {
				totalPatients: [{ $count: 'count' }],

				activePatients: [
					{
						$lookup: {
							from: 'phe-levels',
							localField: '_id',
							foreignField: 'user',
							as: 'pheLevels'
						}
					},
					{
						$addFields: {
							lastTestDate: { $max: '$pheLevels.createdAt' }
						}
					},
					{
						$match: {
							lastTestDate: { $gte: sevenDaysAgo }
						}
					},
					{ $count: 'count' }
				],

				patientsJoinedPerMonth: [
					{
						$group: {
							_id: {
								year: { $year: '$createdAt' },
								month: { $month: '$createdAt' }
							},
							count: { $sum: 1 }
						}
					},
					{
						$sort: {
							'_id.year': 1,
							'_id.month': 1
						}
					}
				]
			}
		}
	])

	const userResult = userStats[0] || {}

	const totalPatients = userResult.totalPatients?.[0]?.count || 0
	const activePatients = userResult.activePatients?.[0]?.count || 0
	const patientsJoinedPerMonth = userResult.patientsJoinedPerMonth || []

	// 2. PHE-LEVEL DATA (only for users of this doctor)
	const doctorUserIds = await User.find({ doctor: admin._id }).distinct('_id')

	const pheStats = await PheLevel.aggregate([
		{
			$match: {
				user: { $in: doctorUserIds } // <== Filter only tests from this doctor’s patients
			}
		},
		{
			$facet: {
				testsThisWeek: [
					{
						$match: {
							createdAt: { $gte: startOfThisWeek, $lte: now }
						}
					},
					{ $count: 'count' }
				],

				testsLastWeek: [
					{
						$match: {
							createdAt: { $gte: startOfLastWeek, $lt: startOfThisWeek }
						}
					},
					{ $count: 'count' }
				],

				testsLast8Weeks: [
					{
						$match: {
							createdAt: { $gte: eightWeeksAgo, $lte: now }
						}
					},
					{
						$group: {
							_id: {
								week: { $isoWeek: '$createdAt' },
								year: { $isoWeekYear: '$createdAt' }
							},
							total: { $sum: 1 }
						}
					},
					{
						$group: {
							_id: null,
							avg: { $avg: '$total' }
						}
					}
				],

				pheAverageRange: [
					{
						$bucket: {
							groupBy: '$phe',
							boundaries,
							default: 'unknown',
							output: { count: { $sum: 1 } }
						}
					}
				]
			}
		}
	])

	const pheResult = pheStats[0] || {}

	const testsThisWeek = pheResult.testsThisWeek?.[0]?.count || 0
	const testsLastWeek = pheResult.testsLastWeek?.[0]?.count || 0
	const averageTestsPerWeek = pheResult.testsLast8Weeks?.[0]?.avg || 0
	const pheAverageRange = pheResult.pheAverageRange || []

	// % changes
	const testsChangePercent = testsLastWeek === 0 ? 100 : ((testsThisWeek - testsLastWeek) / testsLastWeek) * 100

	const avgChangePercent =
		averageTestsPerWeek === 0 ? 100 : ((testsThisWeek - averageTestsPerWeek) / averageTestsPerWeek) * 100

	return {
		totalPatients,
		activePatients,
		testsThisWeek,
		testsLastWeek,
		averageTestsPerWeek,
		testsChangePercent,
		avgChangePercent,
		pheAverageRange,
		patientsJoinedPerMonth
	}
}

async function getUserTests(req: Request, res: Response): Promise<any> {
	try {
		interface Payload {
			limit: string | number
			page: string | number
		}
		const admin = res.locals.admin as IAdmin
		const { isDoctor } = res.locals
		const { userId } = req.params

		const user = await User.findById(userId)
		if (!user) {
			return res.status(404).json({ message: 'user not found' })
		}

		if (isDoctor && `${user.doctor}` !== `${admin._id}`) {
			return res.status(403).json({ message: 'permission denied' })
		}

		let { limit = '10', page = '1' } = req.query as any as Payload
		limit = +limit
		page = +page
		const skip = (page - 1) * limit

		const query = { user: user._id }
		const pkuLevels = await PheLevel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit)
		const count = await PheLevel.countDocuments(query)

		return res.json({ pkuLevels, count })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const controllers = {
	getStats,
	getUserTests
}

export default controllers
