# Parking Pirates

Find parking in Calgary: search a location, compare lots and street zones, and navigate there.

## Why

Parking in Calgary costs different amounts from lot to lot and street to street. Parking Pirates puts the options on one map so drivers can compare before they arrive.

## Features

- Interactive Leaflet map and list view
- Filter by distance and price, including free parking
- Turn-by-turn route display
- Contact form with rate limiting
- Scripts that load Calgary parking data into MongoDB

## How it works

1. Loader scripts collect lot and street-zone data and merge it into one MongoDB collection.
2. The Express API filters by distance from the search point or free parking, and can sort by price.
3. The React client shows results on a Leaflet map and list, and draws a route to the chosen spot.

<!-- ## Screenshots
Add images to docs/screenshots/ and remove this comment.
![Main screen](docs/screenshots/main.png)
-->

## Tech stack

React · Vite · Leaflet · Express · MongoDB

## Project structure

```text
client/              React app
server/server.js     API
server/dataLoader/   parking data scripts
```

## Getting started

```bash
git clone https://github.com/BMHDI/ParkingApp.git
cd ParkingApp
cd server && npm install
# create server/.env, then load the data (run from the repo root)
cd .. && bash LoadDB.sh
cd server && node server.js      # port 5000
```

In a second terminal:

```bash
cd ParkingApp/client
npm install
npm run dev
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `MONGO_URI (server)` | MongoDB connection string |
| `GMAIL_USER, GMAIL_PASS (server)` | Contact form |
| `PORT (server)` | Optional, default 5000 |
| `VITE_API_URL` | Optional. API address for the dev proxy, set in the shell. Default `http://localhost:5000` |

## Current limitations

- The `/api` proxy works in development only. A deployed site needs the server hosted separately and `/api/*` redirected to it.
- The filter bar calls `/api/parking/search`, which the server does not provide yet.
- Accounts are not implemented on the server.
