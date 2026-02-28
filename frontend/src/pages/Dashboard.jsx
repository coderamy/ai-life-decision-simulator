import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useDecision } from '../context/DecisionContext'
import DecisionCard from '../components/DecisionCard'
import { Plus, Brain, FileText, TrendingUp, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

function Dashboard() {
  const { user } = useAuth()
  const { decisions, fetchDecisions, deleteDecision, loading } = useDecision()
  const [stats, setStats] = useState({ total: 0, analyzed: 0, avgConfidence: 0 })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      await fetchDecisions()
    } catch (error) {
      toast.error('Failed to load decisions')
    }
  }

  useEffect(() => {
    if (decisions.length > 0) {
      const analyzed = decisions.filter(d => d.analysis).length
      const totalConfidence = decisions.reduce((sum, d) => 
        sum + (d.analysis?.confidence || 0), 0
      )
      const avgConfidence = analyzed > 0 
        ? Math.round(totalConfidence / analyzed) 
        : 0
      
      setStats({
        total: decisions.length,
        analyzed,
        avgConfidence
      })
    }
  }, [decisions])

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this decision?')) {
      try {
        await deleteDecision(id)
        toast.success('Decision deleted')
      } catch (error) {
        toast.error('Failed to delete decision')
      }
    }
  }

  const recentDecisions = decisions.slice(0, 5)

  return (
    <div className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <h1 style={{ marginBottom: '8px' }}>
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p>Ready to make some smart decisions today?</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3" style={{ marginBottom: '48px' }}>
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-md">
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '12px',
                background: 'rgba(224, 164, 88, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#E0A458'
              }}>
                <Brain size={24} />
              </div>
              <div>
                <p style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>Total Decisions</p>
                <h3 style={{ fontSize: '2rem' }}>{stats.total}</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-md">
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '12px',
                background: 'rgba(46, 204, 113, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2ECC71'
              }}>
                <FileText size={24} />
              </div>
              <div>
                <p style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>Analyzed</p>
                <h3 style={{ fontSize: '2rem' }}>{stats.analyzed}</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center gap-md">
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '12px',
                background: 'rgba(52, 152, 219, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3498DB'
              }}>
                <TrendingUp size={24} />
              </div>
              <div>
                <p style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>Avg Confidence</p>
                <h3 style={{ fontSize: '2rem' }}>{stats.avgConfidence}%</h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          className="card"
          style={{ 
            marginBottom: '48px',
            background: 'linear-gradient(135deg, rgba(224, 164, 88, 0.15) 0%, rgba(243, 156, 18, 0.15) 100%)',
            border: '1px solid rgba(224, 164, 88, 0.3)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 style={{ marginBottom: '8px' }}>New Decision Analysis</h3>
              <p>Get AI-powered insights for your important life decisions</p>
            </div>
            <Link to="/new-decision" className="btn btn-primary">
              <Plus size={20} />
              Analyze Decision
            </Link>
          </div>
        </motion.div>

        {/* Recent Decisions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
            <h2>Recent Decisions</h2>
            <Link to="/history" className="btn btn-ghost">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading decisions...</p>
            </div>
          ) : recentDecisions.length > 0 ? (
            <div className="decision-list">
              {recentDecisions.map((decision, index) => (
                <motion.div
                  key={decision._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <DecisionCard decision={decision} onDelete={handleDelete} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
              <Brain size={48} style={{ color: '#A0AEC0', marginBottom: '16px' }} />
              <h3 style={{ marginBottom: '8px' }}>No decisions yet</h3>
              <p style={{ marginBottom: '24px' }}>Start by analyzing your first important decision</p>
              <Link to="/new-decision" className="btn btn-primary">
                <Plus size={20} />
                Create Your First Decision
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
