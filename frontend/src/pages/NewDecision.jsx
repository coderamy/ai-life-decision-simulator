import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDecision } from '../context/DecisionContext'
import { Brain, Plus, Trash2, ArrowRight, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

function NewDecision() {
  const navigate = useNavigate()
  const { createDecision, analyzeDecision, loading } = useDecision()
  
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Career',
    timeHorizon: '10',
    currentIncome: '',
    familyStatus: 'Single',
    location: '',
    skills: '',
    options: [
      { name: 'Option A', description: '' }
    ]
  })

  const categories = ['Career', 'Finance', 'Education', 'Relationship', 'Health', 'Other']
  const timeHorizons = [
    { value: '5', label: '5 Years' },
    { value: '10', label: '10 Years' },
    { value: '20', label: '20 Years' }
  ]
  const familyStatuses = ['Single', 'Married', 'In Relationship', 'Has Children', 'Supporting Parents']

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleOptionChange = (index, field, value) => {
    const newOptions = [...formData.options]
    newOptions[index] = { ...newOptions[index], [field]: value }
    setFormData(prev => ({ ...prev, options: newOptions }))
  }

  const addOption = () => {
    if (formData.options.length < 3) {
      setFormData(prev => ({
        ...prev,
        options: [...prev.options, { name: `Option ${String.fromCharCode(65 + prev.options.length)}`, description: '' }]
      }))
    }
  }

  const removeOption = (index) => {
    if (formData.options.length > 1) {
      const newOptions = formData.options.filter((_, i) => i !== index)
      setFormData(prev => ({ ...prev, options: newOptions }))
    }
  }

  const handleSubmit = async () => {
    // Validation
    if (!formData.title.trim()) {
      toast.error('Please enter a decision title')
      return
    }
    if (!formData.description.trim()) {
      toast.error('Please describe your decision')
      return
    }
    if (formData.options.some(o => !o.name.trim() || !o.description.trim())) {
      toast.error('Please fill in all option details')
      return
    }

    try {
      // Create decision
      const decision = await createDecision(formData)
      
      // Analyze decision with AI
      toast.loading('Analyzing your decision...', { id: 'analyzing' })
      await analyzeDecision(decision._id)
      toast.success('Analysis complete!', { id: 'analyzing' })
      
      // Navigate to results
      navigate(`/decision/${decision._id}`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to analyze decision', { id: 'analyzing' })
    }
  }

  return (
    <div className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{ marginBottom: '8px' }}>New Decision Analysis</h1>
          <p style={{ marginBottom: '48px' }}>Describe your decision and let AI analyze the potential outcomes</p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-md" style={{ marginBottom: '48px' }}>
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-sm">
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: step >= s ? 'linear-gradient(135deg, #E0A458 0%, #F39C12 100%)' : '#1B263B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                color: step >= s ? '#0D1B2A' : '#A0AEC0',
                border: step >= s ? 'none' : '1px solid #2D3E50',
                transition: 'all 0.3s ease'
              }}>
                {s}
              </div>
              {s < 3 && (
                <div style={{
                  width: '60px',
                  height: '2px',
                  background: step > s ? '#E0A458' : '#2D3E50',
                  transition: 'all 0.3s ease'
                }} />
              )}
            </div>
          ))}
        </div>

        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '48px' }}>
          {/* Main Form */}
          <motion.div
            className="card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {step === 1 && (
              <div>
                <h2 style={{ marginBottom: '24px' }}>Describe Your Decision</h2>
                
                <div className="form-group">
                  <label className="form-label">Decision Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Should I take the job offer in another city?"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    maxLength={100}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Detailed Description *</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Provide as much context as possible about your decision. Include your current situation, what you're considering, and why this decision matters to you..."
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    maxLength={1000}
                    style={{ minHeight: '160px' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: '#A0AEC0', marginTop: '8px' }}>
                    {formData.description.length}/1000 characters
                  </p>
                </div>

                <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={formData.category}
                      onChange={(e) => handleChange('category', e.target.value)}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Time Horizon</label>
                    <select
                      className="form-select"
                      value={formData.timeHorizon}
                      onChange={(e) => handleChange('timeHorizon', e.target.value)}
                    >
                      {timeHorizons.map(th => (
                        <option key={th.value} value={th.value}>{th.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ marginBottom: '24px' }}>Your Options</h2>
                <p style={{ marginBottom: '24px', color: '#A0AEC0' }}>
                  Compare up to 3 options. What are you choosing between?
                </p>

                {formData.options.map((option, index) => (
                  <div key={index} className="card" style={{ marginBottom: '16px', background: 'rgba(13, 27, 42, 0.5)' }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '1.125rem' }}>Option {String.fromCharCode(65 + index)}</h3>
                      {formData.options.length > 1 && (
                        <button
                          onClick={() => removeOption(index)}
                          className="btn btn-ghost"
                          style={{ color: '#E74C3C' }}
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Option Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g., Accept the job offer"
                        value={option.name}
                        onChange={(e) => handleOptionChange(index, 'name', e.target.value)}
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Description</label>
                      <textarea
                        className="form-textarea"
                        placeholder="Describe what this option entails..."
                        value={option.description}
                        onChange={(e) => handleOptionChange(index, 'description', e.target.value)}
                        style={{ minHeight: '100px' }}
                      />
                    </div>
                  </div>
                ))}

                {formData.options.length < 3 && (
                  <button onClick={addOption} className="btn btn-secondary" style={{ width: '100%' }}>
                    <Plus size={18} />
                    Add Another Option
                  </button>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 style={{ marginBottom: '24px' }}>Personal Context</h2>
                <p style={{ marginBottom: '24px', color: '#A0AEC0' }}>
                  This information helps the AI provide more accurate analysis
                </p>

                <div className="grid grid-cols-2" style={{ gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Current Income Range</label>
                    <select
                      className="form-select"
                      value={formData.currentIncome}
                      onChange={(e) => handleChange('currentIncome', e.target.value)}
                    >
                      <option value="">Select...</option>
                      <option value="0-30k">Under $30,000</option>
                      <option value="30k-60k">$30,000 - $60,000</option>
                      <option value="60k-100k">$60,000 - $100,000</option>
                      <option value="100k-150k">$100,000 - $150,000</option>
                      <option value="150k+">Over $150,000</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Family Status</label>
                    <select
                      className="form-select"
                      value={formData.familyStatus}
                      onChange={(e) => handleChange('familyStatus', e.target.value)}
                    >
                      {familyStatuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., New York, NY"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Key Skills</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Software Development, Project Management"
                    value={formData.skills}
                    onChange={(e) => handleChange('skills', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between" style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #2D3E50' }}>
              {step > 1 ? (
                <button onClick={() => setStep(step - 1)} className="btn btn-secondary">
                  Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button onClick={() => setStep(step + 1)} className="btn btn-primary">
                  Continue <ArrowRight size={18} />
                </button>
              ) : (
                <button 
                  onClick={handleSubmit} 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader size={18} className="loading-spinner" style={{ animation: 'spin 1s linear infinite' }} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain size={18} />
                      Analyze Decision
                    </>
                  )}
                </button>
              )}
            </div>
          </motion.div>

          {/* Sidebar Tips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="card" style={{ 
              background: 'linear-gradient(135deg, rgba(224, 164, 88, 0.1) 0%, rgba(243, 156, 18, 0.1) 100%)',
              border: '1px solid rgba(224, 164, 88, 0.2)'
            }}>
              <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Brain size={20} color="#E0A458" />
                Tips for Better Analysis
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#E0A458' }}>•</span>
                  <span style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                    Be specific about your situation and goals
                  </span>
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#E0A458' }}>•</span>
                  <span style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                    Include both pros and cons for each option
                  </span>
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#E0A458' }}>•</span>
                  <span style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                    Think about what matters most to you long-term
                  </span>
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#E0A458' }}>•</span>
                  <span style={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                    Consider your personal values and priorities
                  </span>
                </li>
              </ul>
            </div>

            {/* Summary Card */}
            <div className="card" style={{ marginTop: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Decision Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="flex justify-between">
                  <span style={{ color: '#A0AEC0' }}>Category</span>
                  <span>{formData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#A0AEC0' }}>Time Horizon</span>
                  <span>{formData.timeHorizon} years</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#A0AEC0' }}>Options</span>
                  <span>{formData.options.length}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#A0AEC0' }}>Step</span>
                  <span>{step} of 3</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default NewDecision
