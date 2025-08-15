# Important Notes

- The response structure is generally in this way for all the error cases:

```js
{
  message: 'error message'
}
```

- In case if any api docs don't have the response body, then always assume it to be in this format:

```js
{
  message: 'success message'
}
```

- The OTP for phone/email is always `1234` for now

- The APIs are following usual http status codes:

```log
200 - Success (Used in GET and PATCH API)
201 - Created Successfully (Generally used in POST API)
204 - Deleted Successfully (In this case, body would be missing)
400 - Data Validation Failed
401 - Authorization failed (Always assume you need to login again in this case)
403 - Permission denied
404 - not found
405 - route not implemented
409 - Already exist
410 - Gone, mostly used when things expired (i.e. links, otp, etc)
429 - Too many requests (rate limit)
500 - Server error
```

- In secure APIs, The auth token is provided in header in the following way:

```js
{
  Authorization: 'Bearer <token>'
}
```

- The emoji 🌍 means the API is global and don't require any token
- The emoji 🔒 means the API is secure and requires users token
- The emoji 🔐 means the API is secure and requires admin/doctor token

- The base URL for all API is:

```
https://api.invitrodiagnosticsolutions.com/api
```

- Docs URL:

```
https://api.invitrodiagnosticsolutions.com/docs
```

- Every API for doctors/admins always starts with the path `/api/admin`

- On admin side, when the invite is created then right now, its returning the `hash` also, but its just for development and testing. i.e. When the email functionality is ready then the `hash` won't be received upon successful invite creation

- For google login on admin/doctor dashboard, the finalized Google Client ID is:

```txt
173359945969-dbgbao4td28ochtjuv5jej2nqg84hpic.apps.googleusercontent.com
```

# Links

## General Links

- [Cron Jobs](/docs/cron-jobs.html)
- [Postman Collection](/docs/postman-collection.json) [Use Right Click -> Save as... to download it]
- [Postman Environment](/docs/postman-environment.json) [Use Right Click -> Save as... to download it]

# User API Doc Links

- [Auth Module](/docs/auth.html)
- [User Module](/docs/users.html)
- [PHE Level Module](/docs/phe-levels.html)

# Admin/Doctor API Doc Links

- [Auth Module](/docs/admin-auth.html)
- [Admin/Doctor Module](/docs/admin.html)
- [User Module](/docs/admin-users.html)
- [PHE Level Module](/docs/admin-phe-levels.html)
- [Invites Module](/docs/admin-invites.html)
