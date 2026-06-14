const express = require('express');
const router = express.Router();
const { getQuestions, analyzeCareer } = require('../controllers/careerController');

// GET  /api/career/questions  — fetch quiz questions
router.get('/questions', getQuestions);

// POST /api/career/analyze    — submit answers and get AI career analysis
router.post('/analyze', analyzeCareer);

module.exports = router;
