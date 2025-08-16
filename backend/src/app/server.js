const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware global
app.use(cors());                          // izinkan request dari frontend
app.use(helmet());                        // header keamanan
app.use(express.json());                  // body parser JSON
app.use(express.urlencoded({ extended: true })); // form-urlencoded
app.use(morgan('dev'));                   // logger

// Healthcheck
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'POS API running (JS)' });
});

module.exports = app;
