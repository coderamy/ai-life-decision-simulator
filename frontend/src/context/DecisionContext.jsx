import { createContext, useContext, useState } from 'react'
import api from '../services/api'

const DecisionContext = createContext(null)

export function DecisionProvider({ children }) {
  const [decisions, setDecisions] = useState([])
  const [currentDecision, setCurrentDecision] = useState(null)
  const [loading, setLoading] = useState(false)
  const [analysisResult, setAnalysisResult] = useState(null)

  const createDecision = async (decisionData) => {
    setLoading(true)
    try {
      const response = await api.post('/decisions', decisionData)
      setCurrentDecision(response.data)
      return response.data
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const analyzeDecision = async (decisionId) => {
    setLoading(true)
    try {
      const response = await api.post(`/decisions/${decisionId}/analyze`)
      setAnalysisResult(response.data)
      return response.data
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const fetchDecisions = async () => {
    setLoading(true)
    try {
      const response = await api.get('/decisions')
      setDecisions(response.data)
      return response.data
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const fetchDecision = async (id) => {
    setLoading(true)
    try {
      const response = await api.get(`/decisions/${id}`)
      setCurrentDecision(response.data)
      if (response.data.analysis) {
        setAnalysisResult(response.data.analysis)
      }
      return response.data
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const deleteDecision = async (id) => {
    try {
      await api.delete(`/decisions/${id}`)
      setDecisions(decisions.filter(d => d._id !== id))
    } catch (error) {
      throw error
    }
  }

  const value = {
    decisions,
    currentDecision,
    analysisResult,
    loading,
    createDecision,
    analyzeDecision,
    fetchDecisions,
    fetchDecision,
    deleteDecision,
    setAnalysisResult
  }

  return (
    <DecisionContext.Provider value={value}>
      {children}
    </DecisionContext.Provider>
  )
}

export function useDecision() {
  const context = useContext(DecisionContext)
  if (!context) {
    throw new Error('useDecision must be used within a DecisionProvider')
  }
  return context
}
