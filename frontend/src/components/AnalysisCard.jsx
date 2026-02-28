import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, Target, Lightbulb } from 'lucide-react'

function AnalysisCard({ type, title, content }) {
  const getIcon = () => {
    switch (type) {
      case 'short-term':
        return <TrendingDown size={24} />
      case 'long-term':
        return <TrendingUp size={24} />
      case 'risk':
        return <AlertTriangle size={24} />
      case 'opportunity':
        return <DollarSign size={24} />
      case 'recommendation':
        return <Target size={24} />
      default:
        return <Lightbulb size={24} />
    }
  }

  const getClassName = () => {
    switch (type) {
      case 'risk':
        return 'analysis-card risk'
      case 'opportunity':
        return 'analysis-card opportunity'
      case 'warning':
        return 'analysis-card warning'
      default:
        return 'analysis-card'
    }
  }

  return (
    <div className={`card ${getClassName()}`}>
      <div className="analysis-content">
        <div className="flex items-center gap-sm" style={{ marginBottom: '12px' }}>
          <div style={{ 
            color: type === 'risk' ? '#E74C3C' : type === 'opportunity' ? '#2ECC71' : '#E0A458' 
          }}>
            {getIcon()}
          </div>
          <span className="analysis-title">{title}</span>
        </div>
        <p className="analysis-value" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
          {content}
        </p>
      </div>
    </div>
  )
}

export default AnalysisCard
