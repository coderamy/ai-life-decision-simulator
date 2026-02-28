import { Link } from 'react-router-dom'
import { Calendar, TrendingUp, ChevronRight, Trash2 } from 'lucide-react'

function DecisionCard({ decision, onDelete }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getCategoryBadge = (category) => {
    const colors = {
      Career: '#E0A458',
      Finance: '#2ECC71',
      Education: '#3498DB',
      Relationship: '#9B59B6',
      Health: '#E74C3C',
      Other: '#95A5A6'
    }
    return colors[category] || '#95A5A6'
  }

  return (
    <div className="card decision-item">
      <div className="decision-info">
        <h3 className="decision-title">{decision.title}</h3>
        <div className="decision-meta">
          <span className="flex items-center gap-sm">
            <Calendar size={14} />
            {formatDate(decision.createdAt)}
          </span>
          <span 
            className="badge" 
            style={{ 
              background: `${getCategoryBadge(decision.category)}20`,
              color: getCategoryBadge(decision.category)
            }}
          >
            {decision.category}
          </span>
          {decision.analysis?.confidence !== undefined && (
            <span className="flex items-center gap-sm">
              <TrendingUp size={14} />
              {decision.analysis.confidence}% confidence
            </span>
          )}
        </div>
      </div>
      <div className="decision-actions">
        {onDelete && (
          <button 
            onClick={() => onDelete(decision._id)}
            className="btn btn-ghost"
            style={{ color: '#E74C3C' }}
          >
            <Trash2 size={18} />
          </button>
        )}
        <Link to={`/decision/${decision._id}`} className="btn btn-secondary btn-sm">
          View <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  )
}

export default DecisionCard
