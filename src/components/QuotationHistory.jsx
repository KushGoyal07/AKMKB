import React from 'react'
import { FileText, Plus } from 'lucide-react'

const QuotationHistory = () => {
  return (
    <div className="card p-6">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#1e293b'
        }}>
          Quotation History
        </h3>
        <div style={{
          background: '#3b82f6',
          color: 'white',
          borderRadius: '50%',
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: '700'
        }}>
          0
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: '40px 20px',
        color: '#64748b'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          background: '#f1f5f9',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px'
        }}>
          <FileText size={24} style={{ color: '#94a3b8' }} />
        </div>
        <div style={{
          fontWeight: '600',
          marginBottom: '8px',
          color: '#475569'
        }}>
          No quotations created yet
        </div>
        <div style={{ fontSize: '14px' }}>
          Create your first quotation to see it here
        </div>
      </div>
    </div>
  )
}

export default QuotationHistory
