// Sample mock translation service
async function translateService(text, targetLang) {
  // Mock translate result (replace with real API later)
  return `${text} (translated to ${targetLang})`;
}

module.exports = translateService;
