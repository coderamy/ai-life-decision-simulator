import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { User, Key, Save, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

function Settings() {
  const { user } = useAuth()
  const [apiKey, setApiKey] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) {
      toast.error('Please enter an API key')
      return
    }

    setSaving(true)
    try {
      localStorage.setItem('openai_api_key', apiKey)
      toast.success('API key saved successfully!')
      setApiKey('')
    } catch (error) {
      toast.error('Failed to save API key')
    } finally {
      setSaving(false)
    }
  }

  const handleExportData = () => {
    const data = localStorage.getItem('decisions')
    if (data) {
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'life-decisions-backup.json'
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Data exported successfully!')
    } else {
      toast.error('No data to export')
    }
  }

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all your data? This action cannot be undone.')) {
      localStorage.removeItem('decisions')
      localStorage.removeItem('openai_api_key')
      toast.success('Data cleared successfully!')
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
          <h1 style={{ marginBottom: '8px' }}>Settings</h1>
          <p style={{ marginBottom: '48px' }}>Manage your account and preferences</p>
        </motion.div>

        <div style={{ maxWidth: '600px' }}>
          {/* Profile Section */}
          <motion.div
            className="card"
            style={{ marginBottom: '24px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-md" style={{ marginBottom: '24px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #E0A458 0%, #F39C12 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0D1B2A'
              }}>
                <User size={24} />
              </div>
              <div>
                <h3>Profile Information</h3>
                <p style={{ fontSize: '0.875rem', color: '#A0AEC0' }}>Your account details</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <p style={{ color: '#A0AEC0', fontSize: '0.875rem', marginBottom: '4px' }}>Name</p>
                <p>{user?.name}</p>
              </div>
              <div>
                <p style={{ color: '#A0AEC0', fontSize: '0.875rem', marginBottom: '4px' }}>Email</p>
                <p>{user?.email}</p>
              </div>
            </div>
          </motion.div>

          {/* API Key Section */}
          <motion.div
            className="card"
            style={{ marginBottom: '24px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-md" style={{ marginBottom: '24px' }}>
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
                <Key size={24} />
              </div>
              <div>
                <h3>OpenAI API Key</h3>
                <p style={{ fontSize: '0.875rem', color: '#A0AEC0' }}>Required for AI analysis</p>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">API Key</label>
              <input
                type="password"
                className="form-input"
                placeholder="sk-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <div style={{ 
              padding: '16px', 
              background: 'rgba(243, 156, 18, 0.1)', 
              border: '1px solid rgba(243, 156, 18, 0.2)',
              borderRadius: '8px',
              marginBottom: '16px'
            }}>
              <div className="flex items-start gap-md">
                <AlertCircle size={20} color="#F39C12" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#F39C12', marginBottom: '4px' }}>
                    Get your free API key
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>
                    Visit{' '}
                    <a 
                      href="https://platform.openai.com/api-keys" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: '#E0A458' }}
                    >
                      platform.openai.com
                    </a>{' '}
                    to create a free API key. You get $5 in free credits for new accounts.
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleSaveApiKey}
              className="btn btn-primary"
              disabled={saving}
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save API Key'}
            </button>
          </motion.div>

          {/* Data Management Section */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 style={{ marginBottom: '24px' }}>Data Management</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ 
                padding: '16px', 
                background: 'rgba(46, 204, 113, 0.1)', 
                border: '1px solid rgba(46, 204, 113, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <p style={{ marginBottom: '4px' }}>Export Data</p>
                  <p style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>
                    Download all your decisions as a JSON file
                  </p>
                </div>
                <button onClick={handleExportData} className="btn btn-secondary btn-sm">
                  Export
                </button>
              </div>

              <div style={{ 
                padding: '16px', 
                background: 'rgba(231, 76, 60, 0.1)', 
                border: '1px solid rgba(231, 76, 60, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <p style={{ marginBottom: '4px', color: '#E74C3C' }}>Clear All Data</p>
                  <p style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>
                    Permanently delete all your decisions and data
                  </p>
                </div>
                <button 
                  onClick={handleClearData} 
                  className="btn btn-sm"
                  style={{ 
                    background: 'rgba(231, 76, 60, 0.2)', 
                    color: '#E74C3C',
                    border: '1px solid rgba(231, 76, 60, 0.3)'
                  }}
                >
                  Clear
                </button>
              </div>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            style={{ 
              marginTop: '32px', 
              padding: '24px', 
              textAlign: 'center',
              color: '#A0AEC0',
              fontSize: '0.875rem'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p>AI Life Decision Simulator v1.0.0</p>
            <p style={{ marginTop: '8px' }}>Think rational, long-term, and unbiased.</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Settings
