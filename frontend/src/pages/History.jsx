import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useDecision } from '../context/DecisionContext'
import DecisionCard from '../components/DecisionCard'
import { Search, Filter, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

function History() {
  const { decisions, fetchDecisions, deleteDecision, loading } = useDecision()
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    loadDecisions()
  }, [])

  const loadDecisions = async () => {
    try {
      await fetchDecisions()
    } catch (error) {
      toast.error('Failed to load decisions')
    }
  }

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

  const categories = ['All', 'Career', 'Finance', 'Education', 'Relationship', 'Health', 'Other']

  // Filter and sort decisions
  const filteredDecisions = decisions
    .filter(decision => {
      const matchesSearch = decision.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        decision.description?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === 'All' || decision.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt)
      } else if (sortBy === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt)
      } else if (sortBy === 'confidence') {
        return (b.analysis?.confidence || 0) - (a.analysis?.confidence || 0)
      }
      return 0
    })

  return (
    <div className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{ marginBottom: '8px' }}>Decision History</h1>
          <p style={{ marginBottom: '48px' }}>View and manage all your past decision analyses</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="card"
          style={{ marginBottom: '32px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-lg" style={{ flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
              <Search size={18} style={{ 
                position: 'absolute', 
                left: '16px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#A0AEC0'
              }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '48px' }}
                placeholder="Search decisions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-md">
              <Filter size={18} color="#A0AEC0" />
              <select
                className="form-select"
                style={{ width: '150px' }}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <select
              className="form-select"
              style={{ width: '150px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="confidence">Highest Confidence</option>
            </select>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <p style={{ color: '#A0AEC0' }}>
            Showing {filteredDecisions.length} of {decisions.length} decisions
          </p>
        </div>

        {/* Decision List */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading decisions...</p>
          </div>
        ) : filteredDecisions.length > 0 ? (
          <div className="decision-list">
            {filteredDecisions.map((decision, index) => (
              <motion.div
                key={decision._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * index }}
              >
                <DecisionCard decision={decision} onDelete={handleDelete} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
            <p style={{ color: '#A0AEC0', marginBottom: '16px' }}>
              {searchTerm || categoryFilter !== 'All' 
                ? 'No decisions match your filters'
                : 'No decisions yet'}
            </p>
            {(searchTerm || categoryFilter !== 'All') && (
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setCategoryFilter('All')
                }}
                className="btn btn-secondary"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default History
