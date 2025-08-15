[Goto Home](/docs/index.html)

# 🔐 GET `/admin/users`

## Description

- Returns patients list as per pagination

## Request Query

- `limit` - natural number, default `"10"`, determines the number of items to be shown in each page
- `page` - natural number, default `"1"`, determines the page number

## Response Body for Admins

```json
{
  "patients": [
    {
      "_id": "684fbee15b2daba454b1a71f",
      "name": "Raj Kumar",
      "createdAt": "2025-06-16T06:51:13.924Z",
      "doctor": {
        "_id": "686159cb36e518fe9674f6f9",
        "name": "Test Admin"
      },
      "minTestRange": 50,
      "maxTestRange": 200,
      "lastTestAt": "2025-06-17T11:06:34.000Z",
      "tests": 7
    }
  ],
  "count": 1
}
```

## Response Body for Doctors

```json
{
  "patients": [
    {
      "_id": "686290bf8f80980acb1b497b",
      "name": "M1 mailinator",
      "createdAt": "2025-06-30T13:27:27.799Z",
      "minTestRange": 10,
      "maxTestRange": 200,
      "lastTestAt": "2025-07-01T05:09:44.000Z",
      "tests": 3
    },
    {
      "_id": "684fbee15b2daba454b1a71f",
      "name": "Raj Kumar",
      "createdAt": "2025-06-16T06:51:13.924Z",
      "minTestRange": 50,
      "maxTestRange": 200,
      "lastTestAt": "2025-06-17T11:06:34.000Z",
      "tests": 7
    }
  ],
  "count": 2
}
```

# 🔐 GET `/admin/users/export-csv`

## Description

- Returns the csv file for patients list

# 🔐 PATCH `/admin/users/:patientId`

## Description

- Update doctor of any patient
- If `doctor` is `null`, then it will un-attach that doctor from that patient details

## Request Body

```json
{
  "doctor": "6863e57159e917650151a262"
}
```

[Goto Home](/docs/index.html)
