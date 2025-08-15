# Credentials Required

## Domain name of PKU

- I need the domain name, for now I will assume `ivd.solutions`, Please replace `ivd.solutions` with your exact domain in this document

> **NOTE:** For all these AWS services, Create one IAM user in your preferred region in aws console, and Allow access of SES, SNS, and S3 in that IAM user. Thus, there will be shared: aws access key id, aws secret access key and aws region for all the above credentials

## AWS SES - For emails alerts

- AWS Access Key ID - `AWS_ACCESS_KEY_ID`
- AWS Secret Access Key - `AWS_SECRET_ACCESS_KEY`
- AWS Region - `AWS_REGION`
- AWS SES Sender Email Address - `AWS_SES_SENDER_EMAIL`

## AWS S3 - For file storage

- AWS Access Key ID - `AWS_ACCESS_KEY_ID`
- AWS Secret Access Key - `AWS_SECRET_ACCESS_KEY`
- AWS Region - `AWS_REGION`
- AWS S3 Bucket - `AWS_S3_BUCKET`

## Twilio - For SMS Alerts

- Twilio Account SID - `TWILIO_ACCOUNT_SID`
- Twilio Auth Token - `TWILIO_AUTH_TOKEN`
- Twilio Phone - `TWILIO_PHONE`

## Google Client - For login with google (Optional)

- Client ID - `GOOGLE_CLIENT_ID`
- Client Secret - `GOOGLE_CLIENT_SECRET`
- Client Callback URL - `https://api.ivd.solutions/api/auth/login/google`

## MongoDB Atlas

- Mongodb URI - `MONGODB_URI`
- Mongodb Database - `MONGODB_DATABASE`

## AWS EC2

- Credentials
- For now, free tier EC2 server can also do the job
