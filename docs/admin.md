[Goto Home](/docs/index.html)

# 🔐 GET `/admin`

## Description

- Returns admin profile details

## Response Body

```json
{
  "user": {
    "_id": "686159cb36e518fe9674f6f9",
    "name": "Test Admin",
    "email": "test@gmail.com",
    "phone": "+12345678902",
    "roles": [
      "admin"
    ],
    "createdAt": "2025-06-29T15:20:47.884Z",
    "updatedAt": "2025-06-30T07:43:35.188Z"
  }
}
```

# 🔐 GET `/admin/doctors`

## Description

- Returns the list of doctors as per pagination

## Request Query

- `limit` - natural number, default `"10"`, determines the number of items to be shown in each page
- `page` - natural number, default `"1"`, determines the page number
- `search` - searches for the matching name of the doctor

## Response Body

```json
{
  "doctors": [
    {
      "_id": "6863e57159e917650151a262",
      "name": "john Doe",
      "email": "john@gmail.com",
      "phone": "+11234567890",
      "roles": [
        "doctor"
      ],
      "createdAt": "2025-07-01T13:41:05.611Z",
      "updatedAt": "2025-07-01T13:41:05.611Z"
    }
  ],
  "count": 1
}
```

# 🔐 PATCH `/admin`

## Description

- Update details
- All fields are optional
- If `password` is needed to change, then `oldPassword` is also required
- If `practitionerDetails` is `null`, then it will remove the field completely from database

## Request Body

```json
{
  "password": "123",
  "oldPassword": "123",
  "name": "Test Admin",
  "practitionerDetails": {
    "size": "medium",
    "country": "US",
    "actions": ["research", "patient-management"],
    "specialty": "Any Specialty"
  }
}
```

[Goto Home](/docs/index.html)