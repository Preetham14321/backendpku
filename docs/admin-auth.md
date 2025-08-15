[Goto Home](/docs/index.html)

# 🌍 POST `/admin/auth/login`

## Description

- Returns token after login
- Admin/Doctors email must be verified before login

## Request Body

```js
{
  email: 'raj@gmail.com'
  password: '123456'
}
```

## Response Body

```js
{
  token: 'string',
  role: 'admin' | 'doctor'
}
```

# 🌍 POST `/admin/auth/google-login`

## Description

- Use this api after doing google login on frontend side
- Admin/Doctors email must be verified first

## Request Body

```json
{
  "googleToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImYxMDMzODYwNzE2ZTNhMmFhYjM4MGYwMGRiZTM5YTcxMTQ4NDZiYTEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiI3NDc1NTA2ODMxNDAtMmp1aGU1dGI0dmNicHFoZ252ZWs2cGk3OTVwM2txbnQuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJhdWQiOiI3NDc1NTA2ODMxNDAtMmp1aGU1dGI0dmNicHFoZ252ZWs2cGk3OTVwM2txbnQuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJzdWIiOiIxMTA5OTAyNDcwMjE0MTkxNjc3OTgiLCJlbWFpbCI6InJpdHVyYWpzaGFrdGlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsIm5iZiI6MTc1MjM0MDQwOCwibmFtZSI6IlJpdHVyYWogU2hha3RpIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0xnQTltdjZvX0o2UUhDdGstQVV6eGZSUWtZQkxKTXdjYWNLdGxZNHFhZk9LbXpOX2NaPXM5Ni1jIiwiZ2l2ZW5fbmFtZSI6IlJpdHVyYWoiLCJmYW1pbHlfbmFtZSI6IlNoYWt0aSIsImlhdCI6MTc1MjM0MDcwOCwiZXhwIjoxNzUyMzQ0MzA4LCJqdGkiOiJiZjlhMzk4OWU3MDgwODg0ZmI0NjdmNjE3NGEwMmY3NjE5ZjExNzM3In0.Ik4eBzJamN_u1zJv-DtejlJXvbh8UK01f3UNoeNg6REVMh4ErveTOzXhUUECB6cqsa9mpbDGxbHCAcPuj4hzmGKQW208YU_bdKE-Ap8X5lAEaANfIx4JGA9aTELLbCx7p51RvHKeg4k26-Wo2TtCaIQ_0-RRVsVu1ACWGAv87jyBekGCWCE5J6tZzMFAxXVGh9meFUnvfvwoqWanTptWnafBV7qrtjaQtHjUQRFQo4dLKrZKdSMN5SoEp6A-yjZgzJlQxjpMiS3A38u-1_tvBaCAvCGrNJ647x9ZIr3_yPQ_D-e2sN1JW9SMLmllvyKmAV0CEYZfmpvVYqX-vGiPcw",
  "googleClientId": "747550683140-2juhe5tb4vcbpqhgnvek6pi795p3kqnt.apps.googleusercontent.com"
}
```

## Response Body

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODcyOTk0MTIyMzgxNjBhMzk4NzFlZWQiLCJlbWFpbCI6InJpdHVyYWpzaGFrdGlAZ21haWwuY29tIiwicGhvbmUiOiIrMTEyMzk5OTc4OTAiLCJoYXNoIjoiNGQwYzk4Yjc4ZiIsImlhdCI6MTc1MjM0MDg0OH0.iP5zN-Fe6TjkGV66MAFQtKe7sLtMv1iQUQkZoJ6Q1QA",
  "role": "doctor"
}
```

# 🌍 POST `/admin/auth/verify-email`

## Description

- Verify the admin/doctor email after account creation

## Request Body

```js
{
  email: 'raj@gmail.com',
  otp: '1234'
}
```

# 🌍 POST `/admin/auth/send-email-otp`

## Description

- Sends the OTP to Admin/Doctor email

## Request Body

```js
{
  email: 'raj@gmail.com'
}
```

# 🌍 POST `/admin/auth/check-reset-otp`

## Description

- Checks if the OTP is valid
- Used while doing password reset, when forget password

## Request Body

```js
{
  email: 'raj@gmail.com',
  otp: '1234'
}
```

# 🌍 POST `/admin/auth/reset-password-otp`

## Description

- Resets the password
- Used while doing password reset, when forget password

## Request Body

```js
{
  email: 'raj@gmail.com',
  otp: '1234',
  password: '123456'
}
```

[Goto Home](/docs/index.html)