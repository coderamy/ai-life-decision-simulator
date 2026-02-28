import express from 'express'
import axios from 'axios'
import Decision from '../models/Decision.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:5001'

// Get all decisions for user
router.get('/', auth, async (req, res) => {
  try {
    const decisions = await Decision.find({ user: req.userId })
      .sort({ createdAt: -1 })
    res.json(decisions)
  } catch (error) {
    console.error('Get decisions error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Get single decision
router.get('/:id', auth, async (req, res) => {
  try {
    const decision = await Decision.findOne({ 
      _id: req.params.id,
      user: req.userId 
    })
    
    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' })
    }
    
    res.json(decision)
  } catch (error) {
    console.error('Get decision error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Create new decision
router.post('/', auth, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      timeHorizon,
      options,
      currentIncome,
      familyStatus,
      location,
      skills
    } = req.body

    const decision = new Decision({
      user: req.userId,
      title,
      description,
      category,
      timeHorizon,
      options,
      currentIncome,
      familyStatus,
      location,
      skills
    })

    await decision.save()
    res.status(201).json(decision)
  } catch (error) {
    console.error('Create decision error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Analyze decision with AI
router.post('/:id/analyze', auth, async (req, res) => {
  try {
    const decision = await Decision.findOne({ 
      _id: req.params.id,
      user: req.userId 
    })
    
    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' })
    }

    // Prepare data for AI analysis
    const analysisData = {
      title: decision.title,
      description: decision.description,
      category: decision.category,
      timeHorizon: decision.timeHorizon,
      options: decision.options,
      currentIncome: decision.currentIncome,
      familyStatus: decision.familyStatus,
      location: decision.location,
      skills: decision.skills
    }

    // Call AI engine
    let analysisResult
    try {
      const aiResponse = await axios.post(`${AI_ENGINE_URL}/api/analyze`, analysisData, {
        timeout: 30000
      })
      analysisResult = aiResponse.data
    } catch (aiError) {
      console.error('AI engine error:', aiError.message)
      // Return mock data if AI engine is unavailable
      analysisResult = getMockAnalysis(decision)
    }

    // Save analysis to decision
    decision.analysis = analysisResult
    await decision.save()

    res.json(analysisResult)
  } catch (error) {
    console.error('Analyze decision error:', error)
    res.status(500).json({ message: 'Server error during analysis' })
  }
})

// Delete decision
router.delete('/:id', auth, async (req, res) => {
  try {
    const decision = await Decision.findOneAndDelete({ 
      _id: req.params.id,
      user: req.userId 
    })
    
    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' })
    }
    
    res.json({ message: 'Decision deleted successfully' })
  } catch (error) {
    console.error('Delete decision error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Mock analysis for demo purposes
function getMockAnalysis(decision) {
  const timeHorizon = decision.timeHorizon || 10
  
  return {
    shortTerm: `In the first 1-2 years, "${decision.options[0]?.name || 'your choice'}" would likely provide immediate benefits including skill development and financial stability. You may experience a learning curve but should see initial progress within 6 months.`,
    
    longTerm: `Over ${timeHorizon} years, this decision could significantly impact your career trajectory and financial growth. Based on your profile, the potential for long-term success is promising if you remain committed and adapt to changes in your field.`,
    
    risk: `Medium Risk Level:\n\n• Market/Industry changes could affect outcomes\n• Personal circumstances may change unexpectedly\n• Competition in your field may increase\n\nMitigation: Continuously update skills and maintain flexibility in your plans.`,
    
    opportunity: `By choosing this path, you may be giving up:\n\n• Alternative career opportunities\n• Potential work-life balance in other fields\n• Time that could be invested in other ventures\n\nHowever, the potential gains likely outweigh these costs based on your stated goals.`,
    
    recommendation: `Based on comprehensive analysis of your decision, the recommended path is: ${decision.options[0]?.name || 'Option A'}\n\nThis recommendation considers your long-term goals, current situation, and the potential for growth. However, ensure you maintain backup plans and stay adaptable to changing circumstances.`,
    
    confidence: Math.floor(Math.random() * 20) + 65, // 65-85%
    
    scores: decision.options.map((_, index) => 
      index === 0 ? Math.floor(Math.random() * 15) + 70 : Math.floor(Math.random() * 20) + 50
    )
  }
}

export default router
