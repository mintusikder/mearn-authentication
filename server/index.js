const express = require('express');
const cors = require('cors');
require('dotenv').config()
const cookieParser = require('cookie-parser');
const { connectDB } = require('./config/mongodb');

const app = express()
const port = process.env.PORT || 3000

// Middleware setup
app.use(cors({
    credentials: true,
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000'
}))
app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Start server only after DB connects
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`✅ Server running at http://localhost:${port}`);
    });
});
