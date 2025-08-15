import { Request, Response } from 'express'
import { IUser, User } from './models'
import helpers from '../../utils/helpers'

async function getProfile(req: Request, res: Response) {
	try {
		let user = res.locals.user as IUser

		// @ts-ignore
		user.auth = undefined

		return res.json({ user })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function patchUser(req: Request, res: Response) {
	try {
		const { password, oldPassword, email, forOthers, diagnosed, age, medications, reminder, targetPheRange, targetPheRangeUnit, interests, problems, notifications, fcmToken, deviceId } = req.body
		let user = res.locals.user as IUser

		let token
		if(password && oldPassword) {
			if(user.auth.password !== helpers.getHash(oldPassword)) {
				return res.status(401).json({message: 'Old password is incorrect'})
			}
			user.auth.password = helpers.getHash(password)
			token = helpers.getToken(user)
		}
		if(email && user.email !== email) {
			const u = await User.findOne({email})
			if(u) {
				return res.status(409).json({message: 'user with this email already exist'})
			}
			user.email = email
		}
		user.forOthers = forOthers ?? user.forOthers
		user.diagnosed = diagnosed ?? user.diagnosed
		user.age = age ?? user.age
		user.fcmToken = fcmToken ?? user.fcmToken
		user.deviceId = deviceId ?? user.deviceId
		user.medications = medications ?? user.medications
		user.reminder = reminder ?? user.reminder
		user.targetPheRange = targetPheRange ?? user.targetPheRange
		user.targetPheRangeUnit = targetPheRangeUnit ?? user.targetPheRangeUnit
		user.interests = interests ?? user.interests
		user.problems = problems ?? user.problems
		if(notifications) {
			user.notifications = [...new Set(notifications)] as ('email' | 'phone' | 'push')[]
		}
		await user.save()

		return res.json({ token, message: 'user updated successfully' })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function putProfilePhoto(req: Request, res: Response) {
	try {
		let user = res.locals.user as IUser
		const file = req.file!
		const path = `users/${user._id}/${file.filename}`
		if (user.photo) {
			await helpers.deleteS3File(user.photo)
		}
		user.photo = await helpers.uploadFile(file, path)
		await user.save()
		helpers.deleteFile(file)
		return res.status(201).json({ message: 'photo updated successfully', photo: user.photo })
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

async function deleteProfilePhoto(req: Request, res: Response) {
	try {
		let user = res.locals.user as IUser
		if (!user.photo) {
			return res.status(404).json({ message: 'photo not found' })
		}
		await helpers.deleteS3File(user.photo)
		user.photo = undefined
		await user.save()
		return res.sendStatus(204)
	} catch (error) {
		console.log(error)
		return res.status(500).json({ message: 'server error' })
	}
}

const controllers = {
	getProfile,
	patchUser,
	putProfilePhoto,
	deleteProfilePhoto,
}

export default controllers
