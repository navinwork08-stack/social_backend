const express = require('express');
const { askAI } = require('../controllers/ai')
const AIRoute = express.Router();

AIRoute.post("/aisearch",askAI);

module.exports = AIRoute