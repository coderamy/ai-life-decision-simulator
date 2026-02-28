import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Brain, Home, Plus, History, Settings, LogOut, User } from 'lucide-react'

function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          <Brain size={28} />
          Life<span>Simulator</span>
        </Link>

        <div className="navbar-links">
          <Link 
            to="/dashboard" 
            className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}
          >
            <Home size={18} style={{ marginRight: '8px' }} />
            Dashboard
          </Link>
          
          <Link 
            to="/new-decision" 
            className={`navbar-link ${isActive('/new-decision') ? 'active' : ''}`}
          >
            <Plus size={18} style={{ marginRight: '8px' }} />
            New Decision
          </Link>
          
          <Link 
            to="/history" 
            className={`navbar-link ${isActive('/history') ? 'active' : ''}`}
          >
            <History size={18} style={{ marginRight: '8px' }} />
            History
          </Link>
          
          <Link 
            to="/settings" 
            className={`navbar-link ${isActive('/settings') ? 'active' : ''}`}
          >
            <Settings size={18} style={{ marginRight: '8px' }} />
            Settings
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '16px' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '8px 12px',
              background: 'rgba(224, 164, 88, 0.1)',
              borderRadius: '8px'
            }}>
              <User size={18} color="#E0A458" />
              <span style={{ color: '#E0A458', fontWeight: 500 }}>{user?.name}</span>
            </div>
            
            <button 
              onClick={logout} 
              className="btn btn-ghost"
              style={{ padding: '8px' }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
