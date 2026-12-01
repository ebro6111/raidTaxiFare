# 🚕 Ride Taxi Fare

Taxi Fare Calculator — A simple, responsive web app built with HTML, CSS, JavaScript, Bootstrap , node and express to help users estimate their travel costs effortlessly.

## Features

- Regular and Peak Hour service (+30%)
- Discounts: Student 8%, Low Income 10%, Disability 30%
- Fare calculated on the server
- Remembers last choices (cookie) and keeps bookings per visitor (session)

## Structure

```
taxiFare/
├── backend/     server.js, package.json
├── frontend/    index.html, script.js, style.css
├── .gitignore
└── README.md
```

## Run

```bash
cd backend
npm install
npm run dev
```

Open **http://localhost:3000**

> Do not open `index.html` directly or use Live Server. The Node server must be running.

## Fare Formula

```
Basic Fare = 40 + (55 × km)
Peak Charge = Basic Fare × 0.30   (Peak Hour only)
Total = (Basic Fare + Peak Charge) − Discount
```

Example: 10 km, Peak Hour, Student → **705.64 Birr**

## API

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/fare` | Calculate fare |
| GET | `/api/preferences` | Saved choices |
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | List bookings |
| DELETE | `/api/bookings/:id` | Cancel booking |

