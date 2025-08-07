const express = require('express');
const router = express.Router();
const translateService = require('../services/translateService');

router.post('/', async (req, res) => {
  const { text, targetLang } = req.body;
  try {
    const translatedText = await translateService(text, targetLang);
    res.json({ translatedText });
  } catch (err) {
    res.status(500).json({ error: 'Translation failed' });
  }
});

module.exports = router;
