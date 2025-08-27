const axios = require('axios');

// DeepL API translation service
async function translateService(text, targetLang = 'VI', sourceLang = 'EN') {
  try {
    const apiKey = process.env.DEEPL_API_KEY;
    if (!apiKey) {
      throw new Error('DeepL API key not configured');
    }

    console.log(`Translating: "${text}" from ${sourceLang} to ${targetLang}`);

    const response = await axios.post('https://api-free.deepl.com/v2/translate', {
      text: [text],
      source_lang: sourceLang,
      target_lang: targetLang
    }, {
      headers: {
        'Authorization': `DeepL-Auth-Key ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('DeepL API Response:', JSON.stringify(response.data, null, 2));

    if (response.data && response.data.translations && response.data.translations.length > 0) {
      const translatedText = response.data.translations[0].text;
      console.log(`Translation result: "${translatedText}"`);
      console.log('About to return from service...');
      console.log('Returning:', translatedText);
      return translatedText;
    } else {
      console.log('No translations found in response');
      throw new Error('No translation received from DeepL API');
    }
  } catch (error) {
    console.error('Translation service error:', error.message);
    if (error.response) {
      console.error('DeepL API error response:', error.response.data);
    }
    throw new Error(`Translation failed: ${error.message}`);
  }
}

module.exports = translateService;
