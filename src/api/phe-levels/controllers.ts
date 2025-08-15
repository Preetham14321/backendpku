import { Request, Response } from 'express'
import helpers from '../../utils/helpers'
import { IUser, User } from '../users/models'
import { PheLevel } from './models'
import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  format,
  eachDayOfInterval,
  eachWeekOfInterval,
  eachMonthOfInterval,
  subMonths,
  startOfDay,
  endOfDay
} from 'date-fns'
import { Types } from 'mongoose'

async function postPheLevel(req: Request, res: Response) {
	try {
		const { phe, mood } = req.body
		const user = res.locals.user as IUser

		const pheLevel = await PheLevel.create({
			phe,
			mood,
			user: user._id
		})

		return res.status(201).json({ pheLevel })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function postPheLevelByDevice(req: Request, res: Response) {
	try {
		const { phe, mood } = req.body
		const deviceId = req.params.deviceId

		const user = await User.findOne({deviceId})
    if(!user) {
      return res.status(404).json({message: 'User with this Device ID not found'})
    }

    const pheLevel = await PheLevel.create({
			phe,
			mood,
			user: user._id
		})

		return res.status(201).json({ pheLevel })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getStats(req: Request, res: Response) {
	try {
		const user = res.locals.user as IUser
		const stats = await getStatDetails(`${user._id}`)
		return res.json({ ...stats })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function getStatDetails(userId: string) {
  const now = new Date()
  const weekStart = startOfWeek(now, { weekStartsOn: 0 }) // Sunday
  const weekEnd = endOfWeek(now, { weekStartsOn: 0 }) // Saturday

  const moodScores = { 'sad': 0, 'neutral': 1, 'happy': 2, 'very-happy': 3 } as const
  const moodLevels = ['sad', 'neutral', 'happy', 'very-happy']

  const weeklyData = await PheLevel.aggregate([
    {
      $match: {
        user: new Types.ObjectId(userId),
        createdAt: { $gte: weekStart, $lte: weekEnd }
      }
    },
    {
      $project: {
        phe: 1,
        mood: 1,
        createdAt: 1,
        dateOnly: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
        }
      }
    },
    {
      $group: {
        _id: '$dateOnly',
        averagePheLevel: { $avg: '$phe' },
        moods: { $push: '$mood' }
      }
    }
  ])

  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  const allDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  let totalPhe = 0
  let pheCount = 0
  let totalMoodScore = 0
  let moodTotalCount = 0

  const currentWeekData = allDays.map((day) => {
    const dateStr = format(day, 'yyyy-MM-dd')
    const found = weeklyData.find((d) => d._id === dateStr)

    let averagePheLevel = found?.averagePheLevel || 0
    let averageMood = 'neutral'

    if (found) {
      totalPhe += averagePheLevel
      pheCount++

      let sum = 0
      for (const mood of (found.moods as ('very-happy' | 'happy' | 'neutral' | 'sad')[])) {
        sum += moodScores[mood]
        totalMoodScore += moodScores[mood]
        moodTotalCount++
      }

      const avg = found.moods.length ? sum / found.moods.length : 1
      averageMood = avg % 1 === 0
        ? moodLevels[avg]
        : `between ${moodLevels[Math.floor(avg)]} and ${moodLevels[Math.ceil(avg)]}`
    }

    return {
      day: dayNames[day.getDay()],
      date: dateStr,
      averagePheLevel: Math.round(averagePheLevel),
      averageMood
    }
  })

  const averagePheLevel = pheCount ? Math.round(totalPhe / pheCount) : 0

  const avgMoodScore = moodTotalCount ? totalMoodScore / moodTotalCount : 1
  const averageMood = avgMoodScore % 1 === 0
    ? moodLevels[avgMoodScore]
    : `between ${moodLevels[Math.floor(avgMoodScore)]} and ${moodLevels[Math.ceil(avgMoodScore)]}`

  return {
    currentWeekData,
    averagePheLevel,
    averageMood
  }
}


async function getVitals(req: Request, res: Response) {
	try {
		const { period } = req.query as {period: 'day' | 'week' | 'month' | 'half-year' | 'year'}
		let user = res.locals.user as IUser
		const vitals = await getVitalDetails(`${user._id}`, period)
		return res.json({ ...vitals })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

export async function getVitalDetails(userId: string, period: 'day' | 'week' | 'month' | 'half-year' | 'year') {
  const now = new Date()
  let start: Date
  let end: Date

  switch (period) {
    case 'day':
      start = startOfDay(now)
      end = endOfDay(now)
      break
    case 'week':
      start = startOfWeek(now, { weekStartsOn: 0 })
      end = endOfWeek(now, { weekStartsOn: 0 })
      break
    case 'month':
      start = startOfMonth(now)
      end = endOfMonth(now)
      break
    case 'half-year':
      start = startOfMonth(subMonths(now, 5))
      end = endOfMonth(now)
      break
    case 'year':
      start = startOfMonth(subMonths(now, 11))
      end = endOfMonth(now)
      break
    default:
      throw new Error('Invalid period')
  }

  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  const moodScores = { 'very-happy': 3, happy: 2, neutral: 1, sad: 0 }

  function getAverageMoodLabel(score: number) {
    if (score >= 2.5) return 'between very-happy and happy'
    if (score >= 1.5) return 'between happy and neutral'
    if (score >= 0.5) return 'between neutral and sad'
    return 'sad'
  }

  const rawData = await PheLevel.aggregate([
    {
      $match: {
        user: new Types.ObjectId(userId),
        createdAt: { $gte: start, $lte: end }
      }
    },
    {
      $project: {
        phe: 1,
        mood: 1,
        createdAt: 1,
        dateStr: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        dayOfWeek: { $dayOfWeek: '$createdAt' } // 1=Sunday
      }
    },
    {
      $group: {
        _id: '$dateStr',
        date: { $first: '$createdAt' },
        averagePheLevel: { $avg: '$phe' },
        moods: { $push: '$mood' },
        dayOfWeek: { $first: '$dayOfWeek' }
      }
    }
  ])

  const weekdayMap: Record<string, { pheLevels: number[]; moods: string[] }> = {}
  let totalPhe = 0
  let pheCount = 0
  let totalMoodScore = 0
  let moodCount = 0
  const moodFrequency: Record<string, number> = {}

  for (const entry of rawData) {
    const weekday = dayNames[(entry.dayOfWeek - 1 + 7) % 7]
    // const date = format(new Date(entry.date), 'yyyy-MM-dd')

    if (!weekdayMap[weekday]) {
      weekdayMap[weekday] = {
        // date,
        pheLevels: [],
        moods: []
      }
    }

    // weekdayMap[weekday].date = date
    weekdayMap[weekday].pheLevels.push(entry.averagePheLevel)
    weekdayMap[weekday].moods.push(...entry.moods)

    totalPhe += entry.averagePheLevel
    pheCount++

    for (const mood of entry.moods) {
      moodFrequency[mood] = (moodFrequency[mood] || 0) + 1
      totalMoodScore += moodScores[mood as keyof typeof moodScores]
      moodCount++
    }
  }

  const currentWeekData = dayNames.map((day) => {
    const data = weekdayMap[day]
    if (!data) {
      return {
        day,
        averagePheLevel: 0,
        averageMood: 'neutral'
      }
    }

    const avgPhe =
      data.pheLevels.length > 0
        ? Math.round(data.pheLevels.reduce((a, b) => a + b, 0) / data.pheLevels.length)
        : 0

    const moodFreq: Record<string, number> = {}
    for (const mood of data.moods) {
      moodFreq[mood] = (moodFreq[mood] || 0) + 1
    }

    const topMood = Object.entries(moodFreq).sort((a, b) => b[1] - a[1])[0]?.[0] || 'neutral'

    return {
      day,
      // date: data.date,
      averagePheLevel: avgPhe,
      averageMood: topMood
    }
  })

  const moodDistribution = Object.entries(moodFrequency).reduce((acc, [mood, count]) => {
    const percent = moodCount > 0 ? +(count / moodCount * 100).toFixed(2) : 0
    acc[mood] = { count, percentage: percent }
    return acc
  }, {} as Record<string, { count: number; percentage: number }>)

  const newMoodDistributionStructure = Object.entries(moodDistribution).map(e => ({
    mood: e[0],
    count: e[1].count,
    percentage: e[1].percentage,
  }))

  return {
    period,
    currentWeekData,
    averagePheLevel: pheCount ? Math.round(totalPhe / pheCount) : 0,
    averageMood: moodCount ? getAverageMoodLabel(totalMoodScore / moodCount) : 'neutral',
    moodDistribution: newMoodDistributionStructure
  }
}

const controllers = {
	postPheLevel,
  postPheLevelByDevice,
	getStats,
	getVitals
}

export default controllers
