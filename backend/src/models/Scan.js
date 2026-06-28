const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['image', 'video'], required: true },
  fileName: { type: String, required: true },
  fileSize: { type: Number },
  result: {
    aiProbability: { type: Number, required: true },
    humanProbability: { type: Number, required: true },
    confidenceScore: { type: Number, required: true },
    processingTime: { type: Number, required: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Low' },
    frameAnalysis: { type: String },
  },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
}, { timestamps: true });

module.exports = mongoose.model('Scan', scanSchema);
