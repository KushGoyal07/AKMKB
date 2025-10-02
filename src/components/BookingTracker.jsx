import React from 'react'
import { FileText, CheckCircle, Clock } from 'lucide-react'

const BookingTracker = () => {
  const statuses = [
    {
      title: 'Draft Created',
      description: 'Initial booking details entered',
      completed: true,
      current: true
    },
    {
      title: 'Quotation Generated',
      description: 'Pricing and itinerary created',
      completed: false,
      current: false
    },
    {
      title: 'Services Confirmed',
      description: 'Booking confirmed with suppliers',
      completed: false,
      current: false
    }
  ]

  return (
    <div className="card p-6">
      <h3 style={{
        fontSize: '18px',
        fontWeight: '700',
        marginBottom: '20px',
        color: '#1e293b'
      }}>
        Booking Status Tracker
      </h3>

      <div style={{
        background: '#fef3c7',
        border: '1px solid #f59e0b',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '8px'
        }}>
          <FileText size={16} style={{ color: '#f59e0b' }} />
          <span style={{ fontWeight: '600', color: '#92400e' }}>Current Status</span>
        </div>
        <div style={{ fontSize: '20px', fontWeight: '700', color: '#f59e0b' }}>
          Draft
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {statuses.map((status, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '12px',
            borderRadius: '8px',
            background: status.current ? '#eff6ff' : status.completed ? '#f0fdf4' : '#f8fafc',
            border: `1px solid ${status.current ? '#3b82f6' : status.completed ? '#10b981' : '#e2e8f0'}`
          }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: status.completed ? '#10b981' : status.current ? '#3b82f6' : '#e2e8f0',
              color: status.completed || status.current ? 'white' : '#64748b',
              flexShrink: 0
            }}>
              {status.completed ? (
                <CheckCircle size={14} />
              ) : status.current ? (
                <Clock size={14} />
              ) : (
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'currentColor'
                }} />
              )}
            </div>
            <div>
              <div style={{
                fontWeight: '600',
                color: status.current ? '#1d4ed8' : status.completed ? '#059669' : '#64748b',
                marginBottom: '4px'
              }}>
                {status.title}
              </div>
              <div style={{
                fontSize: '14px',
                color: '#64748b'
              }}>
                {status.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookingTracker
