const Vocabulary = require('../models/Vocabulary');

exports.getVocabulary = async (req, res) => {
  const vocabList = await Vocabulary.find().sort({ createdAt: -1 });
  res.json(vocabList);
};

exports.addVocabulary = async (req, res) => {
  const { word, meaning, example, note } = req.body;
  const newWord = new Vocabulary({ word, meaning, example, note });
  await newWord.save();
  res.status(201).json(newWord);
};

exports.deleteVocabulary = async (req, res) => {
  await Vocabulary.findByIdAndDelete(req.params.id);
  res.status(204).end();
};
