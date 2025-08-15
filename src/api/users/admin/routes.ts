import { Router } from 'express'
import validations from './validations'
import controllers from './controllers'
import auth from '../../../utils/auth'
const router = Router()

router.get('/', validations.getPatients, auth.authorizeAdminOrDoctor, controllers.getPatients)

router.get('/export-csv', auth.authorizeAdminOrDoctor, controllers.getPatientsCsv)

router.patch('/:patientId', validations.patchPatient, auth.authorizeAdmin, controllers.patchPatient)

module.exports = router
