import fs from 'fs'
import crypto from 'crypto'
import nodemailer from 'nodemailer'
import jwt from 'jsonwebtoken'
import twilio from 'twilio'
import { PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { SNSClient, PublishCommand } from '@aws-sdk/client-sns'
import config from './config'
import { Secure } from './types'
import { OAuth2Client } from 'google-auth-library'
import { google } from 'googleapis'
import SMTPTransport from 'nodemailer/lib/smtp-transport'

function deleteOldFiles(directory = 'uploads', maxAgeInMinutes = 5) {
	try {
		const currentTime = new Date()
		const maxAge = maxAgeInMinutes * 60 * 1000

		const files = fs.readdirSync(directory)
		for (const file of files) {
			const filePath = directory + '/' + file
			const stats = fs.statSync(filePath)
			const fileAge = currentTime.getTime() - stats.birthtime.getTime()

			if (fileAge > maxAge) {
				fs.unlinkSync(filePath)
				console.log(`Deleted: ${filePath}`)
			}
		}
	} catch (err) {
		console.error(err)
	}
}

function getHash(password: string) {
	const salt = process.env.PASSWORD_SALT!
	const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512')
	return hash.toString('hex')
}

function getToken(user: Secure, remember: boolean = true): string {
	const { _id, email, phone, auth } = user
	const expiry = remember ? undefined : { expiresIn: '24h' }
	const payload = { _id, email, phone, hash: auth.password.slice(-10) }
	// @ts-ignore
	const token = jwt.sign(payload, process.env.JWT_SECRET!, expiry)
	return token
}

function deleteFile(file: Express.Multer.File | string) {
	try {
		if (typeof file === 'string') {
			fs.unlinkSync(file)
			console.log(`File ${file} deleted!`)
		} else {
			fs.unlinkSync(file.path)
			console.log(`File ${file.filename} deleted!`)
		}
	} catch {}
}

async function uploadFile(file: Express.Multer.File | Buffer, cloudFilePath: string): Promise<string | undefined> {
	try {
		// @ts-ignore
		const fileBuffer = file instanceof Buffer ? file : await fs.promises.readFile(file.path)

		const command = new PutObjectCommand({
			Bucket: process.env.AWS_S3_BUCKET!,
			Key: cloudFilePath,
			Body: fileBuffer,
			ACL: 'public-read'
		})

		await config.S3.send(command)
		return getS3FileUrl(cloudFilePath)
	} catch (error) {
		console.log(error)
	}
}

async function deleteS3File(path: string, completeUrl = true) {
	if (completeUrl) {
		const initial = getS3FileUrl('')
		path = path.slice(initial.length)
	}
	const command = new DeleteObjectCommand({
		Bucket: process.env.AWS_S3_BUCKET!,
		Key: path
	})

	try {
		await config.S3.send(command)
		console.log(`File deleted successfully.`)
	} catch (error) {
		console.log(error)
	}
}

function getS3FileUrl(path: string) {
	return `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${path}`
}

function getRandomOtp(digits: number = 4): string {
	if (config.isDevelopment) {
		return '1234'
	}
	// TODO: remove this 1234 logic
	return '1234'
	let otp = `${Math.random()}`.slice(-digits)
	return otp
}

async function sendAWSSms(phone: string, message: string) {
	if (config.isDevelopment) {
		return
	}
	const snsClient = new SNSClient({
		region: process.env.AWS_REGION!,
		credentials: {
			accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
			secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
		}
	})

	const command = new PublishCommand({
		PhoneNumber: phone,
		Message: message
	})

	try {
		const result = await snsClient.send(command)
		console.log('Message sent with MessageId:', result)
		return result
		return result.MessageId
	} catch (error) {
		console.error('Error sending SNS message:', error)
		throw error
	}
}

async function sendSms(phone: string, message: string) {
	// if (config.isDevelopment) {
	// 	return
	// }
	// TODO: remove this line
	return
	const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
	const response = await twilioClient.messages.create({
		to: phone,
		from: process.env.TWILIO_PHONE,
		body: message
	})
	return response
}

async function sendOauthGmail(email: string, subject: string, body?: string, html?: string) {
	try {
		// return
		const oAuth2Client = new google.auth.OAuth2(
			process.env.GMAIL_CLIENT_ID,
			process.env.GMAIL_CLIENT_SECRET,
			'https://developers.google.com/oauthplayground'
		)
		oAuth2Client.setCredentials({ refresh_token: process.env.GMAIL_REFRESH_TOKEN })

		// TODO: make sure to call this within every 7 days in test mode (in cron job) otherwise, your refresh token will expire
		// TODO: check if the token expires in 7 days, since its in production
		const accessToken = await oAuth2Client.getAccessToken()
		if (!accessToken?.token) {
			throw new Error('Failed to retrieve access token')
		}

		const transporter = nodemailer.createTransport({
			service: 'gmail',
			auth: {
				type: 'OAuth2',
				user: process.env.GMAIL_SENDER_EMAIL,
				clientId: process.env.GMAIL_CLIENT_ID,
				clientSecret: process.env.GMAIL_CLIENT_SECRET,
				refreshToken: process.env.GMAIL_REFRESH_TOKEN,
				accessToken: accessToken?.token
			}
		} as SMTPTransport.Options)

		const info = await transporter.sendMail({
			from: `${process.env.GMAIL_SENDER_NAME} <${process.env.GMAIL_SENDER_EMAIL}>`,
			to: email,
			subject,
			text: body,
			html
		})

		return {
			ok: info.response.includes('250'),
			response: info.response
		}
	} catch (error) {
		console.log(error)
		return { ok: false, response: 'server error' }
	}
}

function encryptAes(message: string) {
	let cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(config.key), config.iv)
	let encrypted = cipher.update(message)
	encrypted = Buffer.concat([encrypted, cipher.final()])
	return encrypted.toString('base64')
}

function decryptAes(cipherText: string) {
	let encryptedText = Buffer.from(cipherText, 'base64')
	let decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(config.key), config.iv)
	let decrypted = decipher.update(encryptedText)
	decrypted = Buffer.concat([decrypted, decipher.final()])
	return decrypted.toString()
}

async function decodeGoogleToken(googleToken: string, googleClientId: string) {
	try {
		const client = new OAuth2Client(googleClientId)
    const ticket = await client.verifyIdToken({
      idToken: googleToken,
      audience: googleClientId
    })
    const payload = ticket.getPayload()
		return payload
	} catch (error) {
		console.log(error)
	}
}

const helpers = {
	deleteOldFiles,
	getHash,
	getToken,
	deleteFile,
	uploadFile,
	deleteS3File,
	getS3FileUrl,
	getRandomOtp,
	sendAWSSms,
	sendSms,
	sendOauthGmail,
	encryptAes,
	decryptAes,
	decodeGoogleToken
}

export default helpers
