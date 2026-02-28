import { useEffect, useState } from 'react'

function ConfidenceMeter({ value = 0, size = 160 }) {
  const [animatedValue, setAnimatedValue] = useState(0)
  
  const radius = (size - 16) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value)
    }, 300)
    return () => clearTimeout(timer)
  }, [value])

  const getColor = () => {
    if (value >= 70) return '#2ECC71'
    if (value >= 40) return '#F39C12'
    return '#E74C3C'
  }

  return (
    <div className="confidence-meter" style={{ width: size, height: size }}>
      <svg className="confidence-circle" width={size} height={size}>
        <circle
          className="confidence-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
        />
        <circle
          className="confidence-progress"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getColor()}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="confidence-text">
        <div className="confidence-value" style={{ color: getColor() }}>
          {Math.round(animatedValue)}%
        </div>
        <div className="confidence-label">Confidence</div>
      </div>
    </div>
  )
}

export default ConfidenceMeter
