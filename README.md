# CampusEventHub
University Event & Club Portal (Node.js, Express, EJS, Bootstrap)

## Run
1. Install Node.js (LTS) from nodejs.org
2. Open this folder in a terminal
3. `npm install`
4. `npm start`
5. Open http://localhost:3000

## Pages
- `/` events and category filter
- `/events/:id` details and registration
- `/organizer` create, edit, delete, participant list
- `/api/events` JSON API

## Notes
- Data is saved in `data/events.json`. Delete it to reset.
- Internet is needed for Bootstrap styling (CDN).
- There is no organizer login, as the proposal did not ask for one.
