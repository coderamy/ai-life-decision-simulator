import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { DecisionProvider } from './context/DecisionContext'
import { Toaster } from 'react-hot-toast'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DecisionProvider>
          <App />
          <Toaster 
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1B263B',
                color: '#FFFFFF',
                border: '1px solid #2D3E50',
              },
            }}
          />
        </DecisionProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
