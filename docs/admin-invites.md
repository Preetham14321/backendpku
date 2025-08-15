[Goto Home](/docs/index.html)

# 🌍 GET `/admin/invites/verify`

## Description

- It verifies the hash which is extracted from the invite link which is sent to admin/doctor email
- It just checks if hash is valid or not

## Request Query

- `hash` - [Required] The hash which can be extracted from the url which was send in email

## Response Body

```json
{
  "invite": {
    "_id": "6863ddfbbb57b2ceadc380f3",
    "email": "rituraj@gmail.com",
    "role": "doctor",
    "admin": "686159cb36e518fe9674f6f9",
    "expiry": "2025-07-11T13:09:15.146Z",
    "status": "pending",
    "createdAt": "2025-07-01T13:09:15.171Z",
    "updatedAt": "2025-07-01T13:09:15.171Z"
  }
}
```

# 🌍 POST `/admin/invites/register`

## Description

- Used to register an admin after he clicks the invite link from email
- The `hash` field can be extracted from url of invite link send to user email

## Request Body

```json
{
  "name": "John Doe",
  "phone": "+12345678901",
  "password": "123",
  "hash": "1234567890"
}
```

## Response Body

```json
{
  "message": "account registered successfully"
}
```

# 🔐 POST `/admin/invites`

## Description

- Used to send a new invites
- `role` field must be either `doctor` or `admin`

## Request Body

```json
{
  "invites": [
    {
      "email": "rituraj@gmail.com",
      "role": "doctor"
    },
    {
      "email": "test@gmail.com",
      "role": "admin"
    }
  ]
}
```

## Response Body

```json
{
  "invites": [
    {
      "email": "rituraj@gmail.com",
      "role": "doctor",
      "admin": "686159cb36e518fe9674f6f9",
      "expiry": "2025-07-11T13:09:15.146Z",
      "status": "pending",
      "_id": "6863ddfbbb57b2ceadc380f3",
      "createdAt": "2025-07-01T13:09:15.171Z",
      "updatedAt": "2025-07-01T13:09:15.171Z"
    },
    {
      "email": "test@gmail.com",
      "role": "admin",
      "admin": "686159cb36e518fe9674f6f9",
      "expiry": "2025-07-11T13:09:15.146Z",
      "status": "pending",
      "_id": "123459cb36e518fe967ac8b",
      "createdAt": "2025-07-01T13:09:15.171Z",
      "updatedAt": "2025-07-01T13:09:15.171Z"
    }
  ]
}
```

# 🔐 GET `/admin/invites`

## Description

- It returns the list of all invites by this current admin
- If invite status is verified, then it also returns the user details like name, phone, _id etc

## Request Query

- `limit` - natural number, default `"10"`, determines the number of items to be shown in each page
- `page` - natural number, default `"1"`, determines the page number

## Response Body

```json
{
  "invites": [
    {
      "_id": "68650a262628d1c9182dfd5a",
      "email": "amit@gmail.com",
      "role": "doctor",
      "admin": {
        "_id": "686159cb36e518fe9674f6f9",
        "name": "Test Admin"
      },
      "expiry": "2025-07-12T10:29:58.091Z",
      "status": "expired",
      "createdAt": "2025-07-02T10:29:58.127Z",
      "updatedAt": "2025-07-14T15:45:15.204Z",
      "expiredAt": "2025-07-14T15:45:15.203Z"
    },
    {
      "_id": "686508072b032e52daed2bc5",
      "email": "subham@gmail.com",
      "role": "doctor",
      "admin": {
        "_id": "686159cb36e518fe9674f6f9",
        "name": "Test Admin"
      },
      "expiry": "2025-07-12T10:20:55.041Z",
      "status": "verified",
      "createdAt": "2025-07-02T10:20:55.047Z",
      "updatedAt": "2025-07-02T10:23:02.247Z",
      "verifiedAt": "2025-07-02T10:23:02.246Z",
      "user": {
        "_id": "687817b369a7f1b21d62dcd7",
        "name": "Banavath Preetham Kumar",
        "phone": "9381624403"
      }
    }
  ],
  "count": 2
}
```

[Goto Home](/docs/index.html)