import axios from 'axios'

const aiService = axios.create({
  baseURL: '/ai',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const analyzeDecision = async (decisionData) => {
  const response = await aiService.post('/api/analyze', decisionData)
  return response.data
}

export const compareOptions = async (options) => {
  const response = await aiService.post('/api/compare', { options })
  return response.data
}

export const healthCheck = async () => {
  const response = await aiService.get('/health')
  return response.data
}

export default aiService
