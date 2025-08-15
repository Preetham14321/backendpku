[Goto Home](/docs/index.html)

# 🔐 GET `/admin/phe-levels/stats`

## Description

- Returns the dashboard stats

## Response Body

```js
{
  // Total number of users in the 'users' collection
  totalPatients: 1200,

  // Users who have at least one test in the last 7 days
  activePatients: 145,

  // Total number of tests (PheLevels) taken in the current week
  testsThisWeek: 320,

  // Total number of tests taken in the previous week
  testsLastWeek: 280,

  // Average number of tests per week over the last 8 weeks
  averageTestsPerWeek: 290.5,

  // % increase or decrease in tests compared to last week
  testsChangePercent: 14.29, // ((320 - 280) / 280) * 100

  // % increase or decrease compared to 8-week average
  avgChangePercent: 10.17, // ((320 - 290.5) / 290.5) * 100

  // Buckets of PHE level values for pie chart visualization
  pheAverageRange: [
    { _id: 0, count: 50 },     // 0 - 199
    { _id: 200, count: 130 },  // 200 - 399
    { _id: 400, count: 210 },  // 400 - 599
    { _id: 600, count: 180 },  // 600 - 799
    { _id: 800, count: 90 },   // 800 - 1000
    { _id: 'unknown', count: 5 } // Outside defined range or invalid
  ],

  // Number of patients who joined per month (last 12 months)
  // Can be used for a bar graph, and compared with previous year
  patientsJoinedPerMonth: [
    { _id: { year: 2024, month: 8 }, count: 80 },
    { _id: { year: 2024, month: 9 }, count: 120 },
    { _id: { year: 2024, month: 10 }, count: 110 },
    { _id: { year: 2024, month: 11 }, count: 90 },
    { _id: { year: 2024, month: 12 }, count: 130 },
    { _id: { year: 2025, month: 1 }, count: 150 },
    { _id: { year: 2025, month: 2 }, count: 170 },
    { _id: { year: 2025, month: 3 }, count: 160 },
    { _id: { year: 2025, month: 4 }, count: 180 },
    { _id: { year: 2025, month: 5 }, count: 190 },
    { _id: { year: 2025, month: 6 }, count: 210 },
    { _id: { year: 2025, month: 7 }, count: 220 }
  ]
}
```

# 🔐 GET `/admin/phe-levels/tests/:userId`

## Description

- Returns the PHE Levels List as per pagination

## Request Params

- `userId` - Its the ID of the patient whose tests needed

## Request Query

- `limit` - natural number, default `"10"`, determines the number of items to be shown in each page
- `page` - natural number, default `"1"`, determines the page number

## Response Body

```js
{
  "pkuLevels": [
    {
      "_id": "68514c3ab79f8322cecc717c",
      "phe": 100,
      "mood": "very-happy",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-17T11:06:34.000Z"
    },
    {
      "_id": "685144dc5627c704c7890946",
      "phe": 90,
      "mood": "happy",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-17T10:35:08.000Z"
    },
    {
      "_id": "685144d45627c704c7890942",
      "phe": 100,
      "mood": "sad",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-17T10:35:00.000Z"
    },
    {
      "_id": "684fc71f35e04cc42ce010a0",
      "phe": 150,
      "mood": "neutral",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-16T07:26:23.000Z"
    },
    {
      "_id": "684fc71935e04cc42ce0109d",
      "phe": 50,
      "mood": "sad",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-16T07:26:17.000Z"
    },
    {
      "_id": "684fc71435e04cc42ce0109a",
      "phe": 100,
      "mood": "happy",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-16T07:26:12.000Z"
    },
    {
      "_id": "684fc70e35e04cc42ce01097",
      "phe": 200,
      "mood": "very-happy",
      "user": "684fbee15b2daba454b1a71f",
      "createdAt": "2025-06-16T07:26:06.000Z"
    }
  ],
  "count": 7
}
```

# 🔒 GET `/phe-levels/vitals`

## Description

- Returns the PHE Vitals

## Request Query

```ts
{
  period: 'day' | 'week' | 'month' | 'half-year' | 'year'
}
```

## Response Body

```js
{
  period: 'month',
  currentWeekData: [
    {
      day: 'sunday',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'monday',
      averagePheLevel: 125,
      averageMood: 'very-happy'
    },
    {
      day: 'tuesday',
      averagePheLevel: 97,
      averageMood: 'sad'
    },
    {
      day: 'wednesday',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'thursday',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'friday',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'saturday',
      averagePheLevel: 0,
      averageMood: 'neutral'
    }
  ],
  averagePheLevel: 111,
  averageMood: 'between happy and neutral',
  moodDistribution: {
    very-happy: {
      count: 2,
      percentage: 28.57
    },
    happy: {
      count: 2,
      percentage: 28.57
    },
    sad: {
      count: 2,
      percentage: 28.57
    },
    neutral: {
      count: 1,
      percentage: 14.29
    }
  }
}
```

[Goto Home](/docs/index.html)
