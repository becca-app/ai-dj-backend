// index.js
require('dotenv').config(); // load .env
const express = require('express'); // import Express
const qs = require('querystring'); // helps build query strings

const app = express();
const PORT = process.env.PORT || 8888;

const CLIENT_ID = process.env.CLIENT_ID;
const REDIRECT_URI = process.env.REDIRECT_URI;
const FRONTEND_URL = process.env.FRONTEND_URL;

// Test route
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// ----------- Step 3: Login route -----------
app.get('/login', (req, res) => {
  const scope = 'user-read-private user-read-email playlist-modify-private playlist-modify-public';
  const queryParams = qs.stringify({
    response_type: 'code',
    client_id: CLIENT_ID,
    scope: scope,
    redirect_uri: REDIRECT_URI,
  });

  // Redirect to Spotify authorization page
  res.redirect(`https://accounts.spotify.com/authorize?${queryParams}`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

