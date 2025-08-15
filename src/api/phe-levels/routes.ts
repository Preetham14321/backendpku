import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import auth from '../../utils/auth'
const router = Router()

router.post('/',  validations.postPheLevel, auth.authorizeUser,controllers.postPheLevel)

router.post('/:deviceId',  validations.postPheLevelByDevice, controllers.postPheLevelByDevice)

router.get('/stats', auth.authorizeUser, controllers.getStats)

router.get('/vitals', auth.authorizeUser, validations.getVitals, controllers.getVitals)

module.exports = router
