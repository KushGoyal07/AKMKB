import React, { useState } from 'react'
import { Building2, TrendingUp, Users, DollarSign, Plus, Edit, Trash2 } from 'lucide-react'
import { hotelData } from '../data/hotelData'

const SupplierPanel = () => {
  const [hotels, setHotels] = useState(hotelData)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingHotel, setEditingHotel] = useState(null)

  const stats = [
    { label: 'Total Hotels', value: hotels.length, color: '#3b82f6', icon: Building2 },
    { label: 'Countries', value: [...new Set(hotels.map(h => h.country))].length, color: '#10b981', icon: TrendingUp },
    { label: 'Cities', value: [...new Set(hotels.map(h => h.city))].length, color: '#f59e0b', icon: Users },
    { label: 'Avg Price', value: `€${Math.round(hotels.reduce((sum, h) => sum + h.dbl_per_person_per_night, 0) / hotels.length)}`, color: '#ef4444', icon: DollarSign }
  ]

  const countries = [...new Set(hotels.map(h => h.country))].sort()

  return (
    <div style={{ padding: '40px 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '40px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <h1 style={{
              fontSize: '32px',
              fontWeight: '800',
              color: '#1e293b',
              marginBottom: '8px'
            }}>
              Supplier Panel
            </h1>
            <p style={{ color: '#64748b', fontSize: '16px' }}>
              Manage your hotel inventory and pricing
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            <Plus size={16} />
            Add Hotel
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-4 mb-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div key={index} className="card p-6">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    background: `${stat.color}20`,
                    padding: '12px',
                    borderRadius: '12px',
                    color: stat.color
                  }}>
                    <IconComponent size={24} />
                  </div>
                </div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  color: stat.color,
                  marginBottom: '4px'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  color: '#64748b',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>

        {/* Hotels Table */}
        <div className="card">
          <div style={{
            padding: '24px',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#1e293b'
            }}>
              Hotel Inventory
            </h2>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Country</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>City</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Hotel Name</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>DBL/TWN (€)</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>TPL (€)</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>CWB (€)</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>CNB (€)</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((hotel, index) => (
                  <tr key={index} style={{
                    borderBottom: '1px solid #e2e8f0',
                    transition: 'background-color 0.2s ease'
                  }}>
                    <td style={{ padding: '16px', fontWeight: '600', color: '#1e293b' }}>{hotel.country}</td>
                    <td style={{ padding: '16px', color: '#64748b' }}>{hotel.city}</td>
                    <td style={{ padding: '16px', color: '#1e293b' }}>{hotel.hotel_name}</td>
                    <td style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#059669' }}>
                      €{hotel.dbl_per_person_per_night}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#059669' }}>
                      €{hotel.tpl_per_person_per_night}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#f59e0b' }}>
                      €{hotel.cwb_per_child_per_night}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#f59e0b' }}>
                      €{hotel.cnb_per_child_per_night}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          style={{
                            background: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          onClick={() => setEditingHotel(hotel)}
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          onClick={() => {
                            setHotels(hotels.filter((_, i) => i !== index))
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SupplierPanel
