[Goto Home](/docs/index.html)

# 🌍 POST `/auth/login`

## Description

- Returns token after login
- `user` field can have `email` or `phone`
- user's phone must be verified before login

## Request Body

```js
{
  user: 'raj@gmail.com'
  password: '123456'
}
```

# 🌍 POST `/auth/google-login`

## Description

- Use this api after doing google login on client side
- Returns `token` after doing google login
- Returns `decoded` in error cases also (as long as `googleToken` is valid)
- user's phone must be verified before doing google login
- If user entry doesn't exist in database, then it returns 404 status with `decoded` field, in this case registration is required from the `decoded` data

## Request Body

```json
{
  "googleToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImYxMDMzODYwNzE2ZTNhMmFhYjM4MGYwMGRiZTM5YTcxMTQ4NDZiYTEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiI3NDc1NTA2ODMxNDAtMmp1aGU1dGI0dmNicHFoZ252ZWs2cGk3OTVwM2txbnQuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJhdWQiOiI3NDc1NTA2ODMxNDAtMmp1aGU1dGI0dmNicHFoZ252ZWs2cGk3OTVwM2txbnQuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJzdWIiOiIxMTA5OTAyNDcwMjE0MTkxNjc3OTgiLCJlbWFpbCI6InJpdHVyYWpzaGFrdGlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsIm5iZiI6MTc1MjMyNzM3NCwibmFtZSI6IlJpdHVyYWogU2hha3RpIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0xnQTltdjZvX0o2UUhDdGstQVV6eGZSUWtZQkxKTXdjYWNLdGxZNHFhZk9LbXpOX2NaPXM5Ni1jIiwiZ2l2ZW5fbmFtZSI6IlJpdHVyYWoiLCJmYW1pbHlfbmFtZSI6IlNoYWt0aSIsImlhdCI6MTc1MjMyNzY3NCwiZXhwIjoxNzUyMzMxMjc0LCJqdGkiOiIxNmYwOGExMDNjZDIyMjE4NGFmZjkwMzQxM2M2NGQyNWNmNTlkM2U3In0.llQASayvy4-8ambol_OUB5voRy7cxYimGpLAtxIZ1SmgCW51Tnd9ChQXvNRG1_3gOKq3e5qRxo0BLU26yn2m7w_-7HXn-eJE_YP1cy3rdssggbBmVEWeIOhaAh2BU0Ln0xStKYI7NGOv9MI-2W_JqvVe6lsWhyfxbjepkaYzwZRiQpwz71UgS8biGd-hSaKFgxf0oYtTs_RjLac-2srq4bYpzta700t6xuIUrHAkrMCEHqqkQPpXRJ1StxRh11VMqnbFBkAjVLwNSmQqUXBWbT25JR3lLPXqNAeNY4-3LErR7ftboWwj5smYrvzYNLfXgvXz0V6zhFpx_ADCUYLnRg",
  "googleClientId": "747550683140-2juhe5tb4vcbpqhgnvek6pi795p3kqnt.apps.googleusercontent.com"
}
```

## Response Body

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODcyNjY0MjVmNTc3Y2ZkNWYzNzdkNDgiLCJlbWFpbCI6InJpdHVyYWpzaGFrdGlAZ21haWwuY29tIiwicGhvbmUiOiIrOTExMjQ1NTY3ODkwIiwiaGFzaCI6IjRlNGNmZDk0MWMiLCJpYXQiOjE3NTIzMjc3NDl9.njOh7CKmJg9aSpbmGAqkIyC935SeXds8uOKyauBQJ3w",
  "decoded": {
    "iss": "https://accounts.google.com",
    "azp": "747550683140-2juhe5tb4vcbpqhgnvek6pi795p3kqnt.apps.googleusercontent.com",
    "aud": "747550683140-2juhe5tb4vcbpqhgnvek6pi795p3kqnt.apps.googleusercontent.com",
    "sub": "110990247021419178345",
    "email": "riturajshakti@gmail.com",
    "email_verified": true,
    "nbf": 1752327374,
    "name": "Rituraj Shakti",
    "picture": "https://lh3.googleusercontent.com/a/ACg8ocLgA9mv6o_J6QHCtk-AUzxfRQkYBLJMwcacKtlY4qafOKmzN_cZ=s96-c",
    "given_name": "Rituraj",
    "family_name": "Shakti",
    "iat": 1752327674,
    "exp": 1752331274,
    "jti": "16f08a103cd222184aff903413c64d25cf59d3e7"
  }
}
```

# 🌍 POST `/auth/register`

## Description

- Register a new user
- Sends the OTP to his phone

## Request Body

```js
{
  name: 'Raj Kumar',
  email: 'raj@gmail.com',
  phone: '+911234567890',
  password: '123456'
}
```

# 🌍 POST `/auth/verify-phone`

## Description

- Verify the users phone after registration
- `user` field can have `email` or `phone`
- Returns the login token also, if phone is verified successfully

## Request Body

```js
{
  user: 'raj@gmail.com',
  otp: '1234'
}
```

## Response Body

```js
{
  message: 'phone verified successfully',
  token: '883h48h88f48gf84m3x934x.3x448x33n3x8n3xmmz.8xzbc4b38438n309m'
}
```

# 🌍 POST `/auth/send-phone-otp`

## Description

- Sends the OTP to users phone
- `user` field can have `email` or `phone`

## Request Body

```js
{
  user: 'raj@gmail.com'
}
```

# 🌍 POST `/auth/check-reset-otp`

## Description

- Checks if the OTP is valid
- Used while doing password reset, when forget password
- `user` field can have `email` or `phone`

## Request Body

```js
{
  user: 'raj@gmail.com',
  otp: '1234'
}
```

# 🌍 POST `/auth/reset-password-otp`

## Description

- Resets the password
- Used while doing password reset, when forget password
- `user` field can have `email` or `phone`

## Request Body

```js
{
  user: 'raj@gmail.com',
  otp: '1234',
  password: '123456'
}
```

[Goto Home](/docs/index.html)