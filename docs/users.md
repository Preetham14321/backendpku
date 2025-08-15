[Goto Home](/docs/index.html)

# 🔒 GET `/users`

## Description

- Returns user details

## Response Body

```js
{
  user: {
    _id: '684fbee15b2daba454b1a71f',
    name: 'Raj Kumar',
    email: 'raj@gmail.com',
    phone: '+911234567890',
    interests: [
      'COPD',
      'Diabetes',
      'Anxiety/Depression',
      'Heart Disease'
    ],
    problems: [
      'Unsure about where to start',
      'Too many responsibilities',
      'Lack of motivation',
      'Health or Physical limitations',
      'Unsure of what works for me',
      'Not enough support from others',
      'Forgetfulness',
      'Access to healthcare',
      'Limited resources'
    ],
    createdAt: '2025-06-16T06:51:13.924Z',
    updatedAt: '2025-06-16T07:20:05.379Z'
  }
}
```

# 🔒 PATCH `/users`

## Description

- Changes `password`, `interests` or `problems`
- All 4 fields (`password`, `oldPassword`, `interests`, `problems`) are optional
- If `password` is given, then `oldPassword` is also required
- `reminder` have the following values: `daily`, `weekly`, `monthly`
- `notifications` array supports the following values: `email`, `phone`, `push`

## Request Body

### Request Body Structure

```ts
interface Body {
  password?: string,
  oldPassword?: string
  email?: string
  forOthers?: boolean
  diagnosed?: string
  age?: string
  medications?: string[]
  reminder?: 'daily' | 'weekly' | 'monthly'
  targetPheRange?: [number, number]
  targetPheRangeUnit?: string
  notifications?: ('email' | 'phone' | 'push')[]
  interests?: string[]
  problems?: string[]
  fcmToken?: string
  deviceId?: string
}
```

### Request Body JSON Example

```json
{
  "password": "123456",
  "oldPassword": "123456",
  "email": "john.doe@gmail.com",
  "forOthers": false,
  "diagnosed": "At birth",
  "age": "18 - 24",
  "medications": [
    "Kuvan",
    "Others"
  ],
  "reminder": "daily",
  "notifications": ["email", "phone", "push"],
  "targetPheRange": [120, 600],
  "targetPheRangeUnit": "µmol/L",
  "interests": [
    "COPD",
    "Diabetes",
    "Anxiety/Depression",
    "Heart Disease"
  ],
  "problems": [
    "Unsure about where to start",
    "Too many responsibilities",
    "Lack of motivation",
    "Health or Physical limitations",
    "Unsure of what works for me",
    "Not enough support from others",
    "Forgetfulness",
    "Access to healthcare",
    "Limited resources"
  ],
  "fcmToken": "eJjK1qK7hBc:APA91bG9B0QnWzZr_tQvYx4y-mBJKJ3eQKQp9-5L4gF6iXeL8cNQ8VvDp9v0K1oYtC3e3LkJsyEXd8QZtWxtMdL3VqN2yzpV7Rp4zLtGq7D1FYwZ9CIl9vGvYdZ0b6eTfR9DUhV7JYxw",
  "deviceId": "8943573479535"
}
```

[Goto Home](/docs/index.html)