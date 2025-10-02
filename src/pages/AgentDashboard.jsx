import React, { useState } from 'react'
import { Plus, FileText, Globe, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import BookingForm from '../components/BookingForm'
import QuotationHistory from '../components/QuotationHistory'
import BookingTracker from '../components/BookingTracker'

const AgentDashboard = () => {
  const [activeTab, setActiveTab] = useState('booking')

  const stats = [
    { label: 'Quotations', value: '0', color: '#3b82f6' },
    { label: 'Countries', value: '15', color: '#10b981' },
    { label: 'Support', value: '24/7', color: '#f59e0b' }
  ]

  return (
    <div style={{ padding: '40px 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '800',
            color: '#1e293b',
            marginBottom: '8px'
          }}>
            Agent Dashboard
          </h1>
          <p style={{ color: '#64748b', fontSize: '16px' }}>
            Create and manage travel bookings with our comprehensive platform
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-3 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6 text-center">
              <div style={{
                fontSize: '36px',
                fontWeight: '800',
                color: stat.color,
                marginBottom: '8px'
              }}>
                {stat.value}
              </div>
              <div style={{
                color: '#64748b',
                fontWeight: '600',
                textTransform: 'uppercase',
                fontSize: '12px',
                letterSpacing: '1px'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-2" style={{ alignItems: 'start' }}>
          {/* Left Column - Booking Form */}
          <div>
            <BookingForm />
          </div>

          {/* Right Column - Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <BookingTracker />
            <QuotationHistory />
            
            {/* Terms and Notes */}
            <div className="card p-6">
              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '16px',
                color: '#1e293b'
              }}>
                Terms and Notes
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'All prices are subject to availability and confirmation',
                  'Cancellation policies apply as per supplier terms',
                  'Travel insurance is recommended for all bookings',
                  'Valid passport required for international travel',
                  'Prices may vary based on seasonal demand'
                ].map((term, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#64748b'
                  }}>
                    <CheckCircle size={16} style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }} />
                    <span>{term}</span>
                  </div>
                ))}
              </div>

              <div style={{
                background: '#fef3c7',
                border: '1px solid #f59e0b',
                borderRadius: '8px',
                padding: '16px',
                marginTop: '20px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}>
                  <AlertCircle size={16} style={{ color: '#f59e0b', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: '600', color: '#92400e', marginBottom: '4px' }}>
                      Important Notice
                    </div>
                    <div style={{ fontSize: '14px', color: '#92400e' }}>
                      Please review all terms carefully before confirming your booking. Contact our support team for any clarifications.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgentDashboard
