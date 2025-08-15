require('dotenv').config()

import express from 'express'
import morgan from 'morgan'
import cron from './src/utils/cron'
import constants from './src/utils/constants'
import colors from 'colors'
import config from './src/utils/config'
import services from './src/utils/services'

const app = express()
app.use(config.helmet)
app.use(morgan('dev'))
app.use(express.json())
app.use('/docs', express.static('public', {index: 'index.html'}))
app.use(config.cors)
app.use('/api', config.limiter)

app.all(['/', '/api'], (req, res) => res.json({ message: 'server running ⚡⚡' }))

// API routes
app.use('/api/auth', require('./src/api/auth/routes'))
app.use('/api/users', require('./src/api/users/routes'))
app.use('/api/phe-levels', require('./src/api/phe-levels/routes'))

app.use('/api/admin', require('./src/api/admin/routes'))
app.use('/api/admin/auth', require('./src/api/auth/admin/routes'))
app.use('/api/admin/phe-levels', require('./src/api/phe-levels/admin/routes'))
app.use('/api/admin/users', require('./src/api/users/admin/routes'))
app.use('/api/admin/invites', require('./src/api/invites/admin/routes'))

// error handler
app.use(config.errorHandler)

app.use((req, res) => res.status(405).json({message: 'route not implemented'}))

app.listen(process.env.PORT, async () => {
	console.log('INFO: '.green + 'Server started!')

	// connecting mongodb
	const client = await config.mongooseConnection
	constants.db = client.connection
	console.log('INFO: '.green + 'Atlas connected!')
})

constants.cron = cron
constants.colors = colors
services