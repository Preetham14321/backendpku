import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import { ImageUploader } from '../../utils/uploaders'
import auth from '../../utils/auth'
const router = Router()

router.get('/', auth.authorizeUser, controllers.getProfile)

router.patch('/', validations.patchUser, auth.authorizeUser, controllers.patchUser)

// router.put(
// 	'/photo',
// 	ImageUploader.single('photo'),
// 	validations.putProfilePhoto,
// 	auth.authorizeUser,
// 	controllers.putProfilePhoto
// )

// router.delete('/photo', auth.authorizeUser, controllers.deleteProfilePhoto)

module.exports = router
