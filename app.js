const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'), { setHeaders: res => res.set('X-Content-Type-Options', 'nosniff') }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: 'campus-event-hub-secret', resave: false, saveUninitialized: false }));
app.use((req, res, next) => { res.locals.user = req.session.user || null; next(); });

app.get('/about', (req, res) => res.render('about'));
app.use('/', require('./routes/auth'));
app.use('/', require('./routes/events'));
app.use('/organizer', require('./middleware/auth').requireOrganizer, require('./routes/organizer'));

app.use((req, res) => res.status(404).render('message', { text: 'Page not found.' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`CampusEventHub running at http://localhost:${PORT}`));
