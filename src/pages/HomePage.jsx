import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Building2, Shield, TrendingUp, Globe, Award } from 'lucide-react'

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: 'white',
        padding: '80px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center mb-6">
            <h1 style={{
              fontSize: '48px',
              fontWeight: '800',
              marginBottom: '24px',
              background: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Empowering the B2B Travel Ecosystem
            </h1>
            <p style={{
              fontSize: '20px',
              color: '#cbd5e1',
              maxWidth: '600px',
              margin: '0 auto 40px',
              lineHeight: '1.6'
            }}>
              Premium travel booking platform connecting agents, suppliers, and administrators through smart connectivity
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/agent" className="btn btn-primary" style={{ fontSize: '16px', padding: '16px 32px' }}>
                Start Booking
              </Link>
              <Link to="/europe-tour" className="btn btn-secondary" style={{
                background: 'transparent',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                fontSize: '16px',
                padding: '16px 32px'
              }}>
                View Featured Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <div className="grid grid-4">
            <div className="text-center">
              <div style={{
                fontSize: '48px',
                fontWeight: '800',
                color: '#3b82f6',
                marginBottom: '8px'
              }}>500+</div>
              <div style={{ color: '#6b7280', fontWeight: '600' }}>Travel Agents</div>
            </div>
            <div className="text-center">
              <div style={{
                fontSize: '48px',
                fontWeight: '800',
                color: '#10b981',
                marginBottom: '8px'
              }}>150+</div>
              <div style={{ color: '#6b7280', fontWeight: '600' }}>Suppliers</div>
            </div>
            <div className="text-center">
              <div style={{
                fontSize: '48px',
                fontWeight: '800',
                color: '#f59e0b',
                marginBottom: '8px'
              }}>50K+</div>
              <div style={{ color: '#6b7280', fontWeight: '600' }}>Bookings</div>
            </div>
            <div className="text-center">
              <div style={{
                fontSize: '48px',
                fontWeight: '800',
                color: '#ef4444',
                marginBottom: '8px'
              }}>24/7</div>
              <div style={{ color: '#6b7280', fontWeight: '600' }}>Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 0', background: '#f8fafc' }}>
        <div className="container">
          <div className="text-center mb-6">
            <h2 style={{
              fontSize: '36px',
              fontWeight: '800',
              marginBottom: '16px',
              color: '#1e293b'
            }}>
              Why Choose Eufro SmartAgent?
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Advanced features designed for modern travel professionals
            </p>
          </div>

          <div className="grid grid-3">
            <div className="card p-6 text-center">
              <div style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: 'white'
              }}>
                <Users size={32} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>
                Agent Dashboard
              </h3>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                Comprehensive booking management with real-time quotations and itinerary creation
              </p>
            </div>

            <div className="card p-6 text-center">
              <div style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: 'white'
              }}>
                <Building2 size={32} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>
                Supplier Network
              </h3>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                Connect with premium hotels and service providers across Europe
              </p>
            </div>

            <div className="card p-6 text-center">
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: 'white'
              }}>
                <Shield size={32} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>
                Admin Control
              </h3>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                Advanced analytics and system management for complete oversight
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        color: 'white'
      }}>
        <div className="container text-center">
          <h2 style={{
            fontSize: '36px',
            fontWeight: '800',
            marginBottom: '16px'
          }}>
            Ready to Transform Your Travel Business?
          </h2>
          <p style={{
            fontSize: '18px',
            marginBottom: '32px',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Join thousands of travel professionals who trust Eufro SmartAgent for their booking needs
          </p>
          <Link to="/agent" className="btn" style={{
            background: 'white',
            color: '#3b82f6',
            fontSize: '16px',
            padding: '16px 32px',
            fontWeight: '700'
          }}>
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
