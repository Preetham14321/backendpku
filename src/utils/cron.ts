import cron from 'node-cron'
import helpers from './helpers'
import { User } from '../api/users/models'

// delete old files every hour
// cron.schedule('0 * * * *', async () => {
// 	console.log('🕒  Deleting old files!')
// 	helpers.deleteOldFiles()
// 	console.log('✅  Old files deleted!')
// })

// removes all unverified users
cron.schedule('5 */2 * * *', async () => {
	console.log('🕒  Deleting unverified users which are created 2 hours ago!')
	try {
		const now = new Date()
		now.setHours(now.getHours() - 2)
		await User.deleteMany({
			$or: [{ 'auth.phoneVerified': { $exists: false } }, { 'auth.phoneVerified': false }],
			createdAt: {$lt: now}
		})
	} catch (error) {}
	console.log('✅  Unverified users deleted!')
})

export default cron
