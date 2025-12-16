const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
  userInput: {
    age: Number,
    height: Number,
    weight: Number,
    symptoms: String
  },
  aiResult: {
    riskLevel: String,
    confidence: Number,
    advice: String,
    riskFactors: [String]
  },
  status: { type: String, enum: ['Pending', 'Resolved'], default: 'Pending' },
  actionTaken: { type: String, default: 'Waiting for action' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analysis', AnalysisSchema);