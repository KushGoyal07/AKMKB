import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe, Menu } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <header style={{
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container">
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 0',
          flexWrap: 'nowrap'
        }}>
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: 'white',
            fontSize: '24px',
            fontWeight: '700',
            whiteSpace: 'nowrap'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '8px',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)'
            }}>
              <Globe size={28} />
            </div>
            <div>
              <div>Eufro SmartAgent</div>
              <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: '400' }}>
                Smart Travel Connectivity
              </div>
            </div>
          </Link>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'nowrap'
          }}>
            <Link
              to="/agent"
              style={{
                padding: '10px 16px',
                color: isActive('/agent') ? '#3b82f6' : 'white',
                background: isActive('/agent') ? 'white' : 'transparent',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              Agent Dashboard
            </Link>
            <Link
              to="/supplier"
              style={{
                padding: '10px 16px',
                color: isActive('/supplier') ? '#3b82f6' : 'white',
                background: isActive('/supplier') ? 'white' : 'transparent',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              Supplier Panel
            </Link>
            <Link
              to="/admin"
              style={{
                padding: '10px 16px',
                color: isActive('/admin') ? '#3b82f6' : 'white',
                background: isActive('/admin') ? 'white' : 'transparent',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              Admin Console
            </Link>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'nowrap'
          }}>
            <Link to="/europe-tour" className="btn btn-secondary" style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)',
              fontSize: '13px',
              padding: '8px 16px'
            }}>
              Featured Tour
            </Link>
            <button className="btn btn-primary" style={{
              background: 'white',
              color: '#3b82f6',
              fontSize: '13px',
              padding: '8px 16px'
            }}>
              Get Started
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
