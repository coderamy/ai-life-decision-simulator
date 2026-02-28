import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, TrendingUp, Shield, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react'

function Landing() {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'AI-Powered Analysis',
      description: 'Advanced AI simulates long-term consequences of your decisions using sophisticated modeling'
    },
    {
      icon: <TrendingUp size={32} />,
      title: '5 & 10 Year Projections',
      description: 'See how your choices impact your future with detailed short and long-term forecasts'
    },
    {
      icon: <Shield size={32} />,
      title: 'Risk Assessment',
      description: 'Comprehensive risk analysis helps you identify potential pitfalls before they happen'
    },
    {
      icon: <Lightbulb size={32} />,
      title: 'Opportunity Cost Analysis',
      description: 'Understand what you\'re giving up with each choice to make informed decisions'
    }
  ]

  const benefits = [
    'Unbiased, rational analysis',
    'Emotional vs financial impact comparison',
    'Confidence score for each recommendation',
    'Decision history tracking',
    'Compare multiple options side-by-side',
    'Export and share your analysis'
  ]

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          className="container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="hero-title fade-in">
            Make Smarter<br />
            <span>Life Decisions</span>
          </h1>
          <p className="hero-subtitle fade-in stagger-1">
            Your personal AI-powered decision simulator. Analyze choices, 
            understand consequences, and plan your future with confidence.
          </p>
          <div className="hero-buttons fade-in stagger-2">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Sign In
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ textAlign: 'center', marginBottom: '16px' }}>
              Powerful Decision Analysis
            </h2>
            <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              Our AI analyzes every dimension of your decisions to help you make the best choice
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="card feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: '64px 0', background: 'rgba(13, 27, 42, 0.5)' }}>
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: '64px' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 style={{ marginBottom: '24px' }}>
                Why Choose Life Simulator?
              </h2>
              <p style={{ marginBottom: '32px', fontSize: '1.125rem' }}>
                Stop making important decisions based on gut feelings. 
                Get data-driven insights that consider all aspects of your life.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {benefits.map((benefit, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-md"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <CheckCircle size={20} color="#2ECC71" />
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: 'center' }}
            >
              <div className="card" style={{ 
                background: 'linear-gradient(135deg, rgba(224, 164, 88, 0.15) 0%, rgba(243, 156, 18, 0.15) 100%)',
                border: '1px solid rgba(224, 164, 88, 0.3)',
                padding: '48px'
              }}>
                <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>
                  Sample Analysis Output
                </h3>
                <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="flex justify-between">
                    <span style={{ color: '#A0AEC0' }}>Short-Term Impact</span>
                    <span style={{ color: '#2ECC71' }}>Positive</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#A0AEC0' }}>Long-Term Impact</span>
                    <span style={{ color: '#2ECC71' }}>Highly Positive</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#A0AEC0' }}>Risk Level</span>
                    <span style={{ color: '#F39C12' }}>Medium</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#A0AEC0' }}>Confidence</span>
                    <span style={{ color: '#E0A458', fontWeight: 'bold' }}>78%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '96px 0', textAlign: 'center' }}>
        <motion.div
          className="container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 style={{ marginBottom: '16px' }}>
            Ready to Make Better Decisions?
          </h2>
          <p style={{ marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Join thousands of users who are making smarter life decisions with AI-powered insights.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Start Free Today <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '32px 0', 
        borderTop: '1px solid var(--border)',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            © 2024 AI Life Decision Simulator. Think rational, long-term, and unbiased.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Landing
