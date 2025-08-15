[Goto Home](/docs/index.html)

# 🌍 POST `/phe-levels/:deviceId`

## Description

- This is a public api, to be used by other app where PKU Meter is connected
- Post a new phe level test entry
- `phe` value should be in range 10-1000
- `mood` should have one of these values: `very-happy`, `happy`, `neutral`, `sad`
- `deviceId` in url param must map to any existing user

## Request Body

```js
{
  phe: 150,
  mood: 'very-happy'
}
```

## Response Body

```js
{
  pheLevel: {
    phe: 150,
    mood: 'very-happy',
    user: '684fbee15b2daba454b1a71f',
    _id: '684fc71f35e04cc42ce010a0',
    createdAt: '2025-06-16T07:26:23.000Z'
  }
}
```

# 🔒 POST `/phe-levels`

## Description

- Post a new phe level test entry
- `phe` value should be in range 10-1000
- `mood` should have one of these values: `very-happy`, `happy`, `neutral`, `sad`

## Request Body

```js
{
  phe: 150,
  mood: 'very-happy'
}
```

## Response Body

```js
{
  pheLevel: {
    phe: 150,
    mood: 'very-happy',
    user: '684fbee15b2daba454b1a71f',
    _id: '684fc71f35e04cc42ce010a0',
    createdAt: '2025-06-16T07:26:23.000Z'
  }
}
```

# 🔒 GET `/phe-levels/stats`

## Description

- Returns the PHE Level Stats

## Response Body

```js
{
  currentWeekData: [
    {
      day: 'sunday',
      date: '2025-06-15',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'monday',
      date: '2025-06-16',
      averagePheLevel: 125,
      averageMood: 'between neutral and happy'
    },
    {
      day: 'tuesday',
      date: '2025-06-17',
      averagePheLevel: 97,
      averageMood: 'between neutral and happy'
    },
    {
      day: 'wednesday',
      date: '2025-06-18',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'thursday',
      date: '2025-06-19',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'friday',
      date: '2025-06-20',
      averagePheLevel: 0,
      averageMood: 'neutral'
    },
    {
      day: 'saturday',
      date: '2025-06-21',
      averagePheLevel: 0,
      averageMood: 'neutral'
    }
  ],
  averagePheLevel: 111,
  averageMood: 'between neutral and happy'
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
  moodDistribution: [
    {
      mood: 'very-happy',
      count: 2,
      percentage: 28.57
    },
    {
      mood: 'happy',
      count: 2,
      percentage: 28.57
    },
    {
      mood: 'sad',
      count: 2,
      percentage: 28.57
    },
    {
      mood: 'neutral',
      count: 1,
      percentage: 14.29
    }
  ]
}
```

[Goto Home](/docs/index.html)
