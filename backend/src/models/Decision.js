import mongoose from 'mongoose'

const optionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
}, { _id: false })

const analysisSchema = new mongoose.Schema({
  shortTerm: String,
  longTerm: String,
  risk: String,
  opportunity: String,
  recommendation: String,
  confidence: {
    type: Number,
    min: 0,
    max: 100
  },
  scores: [Number]
}, { _id: false })

const decisionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  category: {
    type: String,
    enum: ['Career', 'Finance', 'Education', 'Relationship', 'Health', 'Other'],
    default: 'Other'
  },
  timeHorizon: {
    type: Number,
    enum: [5, 10, 20],
    default: 10
  },
  options: [optionSchema],
  currentIncome: String,
  familyStatus: String,
  location: String,
  skills: String,
  analysis: analysisSchema,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

// Update timestamp on save
decisionSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

const Decision = mongoose.model('Decision', decisionSchema)

export default Decision
