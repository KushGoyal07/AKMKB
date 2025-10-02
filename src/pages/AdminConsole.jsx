import React, { useState } from 'react'
import { BarChart3, Users, Building2, TrendingUp, DollarSign, Globe, Calendar, Shield } from 'lucide-react'

const AdminConsole = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Total Bookings', value: '1,247', change: '+12%', color: '#3b82f6', icon: Calendar },
    { label: 'Active Agents', value: '89', change: '+5%', color: '#10b981', icon: Users },
    { label: 'Revenue', value: '€245K', change: '+18%', color: '#f59e0b', icon: DollarSign },
    { label: 'Countries', value: '15', change: '0%', color: '#ef4444', icon: Globe }
  ]

  const recentBookings = [
    { id: 'BK001', agent: 'John Smith', destination: 'Paris, France', amount: '€2,450', status: 'Confirmed', date: '2024-01-15' },
    { id: 'BK002', agent: 'Sarah Johnson', destination: 'Rome, Italy', amount: '€1,890', status: 'Pending', date: '2024-01-14' },
    { id: 'BK003', agent: 'Mike Wilson', destination: 'Berlin, Germany', amount: '€3,200', status: 'Confirmed', date: '2024-01-14' },
    { id: 'BK004', agent: 'Emma Davis', destination: 'Barcelona, Spain', amount: '€1,650', status: 'Draft', date: '2024-01-13' },
    { id: 'BK005', agent: 'David Brown', destination: 'Amsterdam, Netherlands', amount: '€2,100', status: 'Confirmed', date: '2024-01-13' }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return '#10b981'
      case 'Pending': return '#f59e0b'
      case 'Draft': return '#64748b'
      default: return '#64748b'
    }
  }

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
            Admin Console
          </h1>
          <p style={{ color: '#64748b', fontSize: '16px' }}>
            Complete system overview and management dashboard
          </p>
        </div>

        {/* Stats Grid */}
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
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: stat.change.startsWith('+') ? '#10b981' : '#ef4444',
                    background: stat.change.startsWith('+') ? '#f0fdf4' : '#fef2f2',
                    padding: '4px 8px',
                    borderRadius: '12px'
                  }}>
                    {stat.change}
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

        <div className="grid grid-2" style={{ alignItems: 'start' }}>
          {/* Recent Bookings */}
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
                Recent Bookings
              </h2>
            </div>
            
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {recentBookings.map((booking, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    background: '#f8fafc',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div>
                      <div style={{
                        fontWeight: '600',
                        color: '#1e293b',
                        marginBottom: '4px'
                      }}>
                        {booking.id} - {booking.agent}
                      </div>
                      <div style={{
                        fontSize: '14px',
                        color: '#64748b',
                        marginBottom: '4px'
                      }}>
                        {booking.destination}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: '#94a3b8'
                      }}>
                        {booking.date}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontWeight: '700',
                        color: '#1e293b',
                        marginBottom: '4px'
                      }}>
                        {booking.amount}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: getStatusColor(booking.status),
                        background: `${getStatusColor(booking.status)}20`,
                        padding: '2px 8px',
                        borderRadius: '12px'
                      }}>
                        {booking.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Analytics */}
          <div className="card p-6">
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#1e293b',
              marginBottom: '24px'
            }}>
              System Analytics
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Performance Metrics */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px'
                }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Booking Conversion Rate
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#10b981' }}>
                    78%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: '78%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px'
                }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Agent Activity
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#3b82f6' }}>
                    92%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: '92%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)'
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px'
                }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    System Uptime
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#10b981' }}>
                    99.9%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: '99.9%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                  }} />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ marginTop: '32px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '16px'
              }}>
                Quick Actions
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button className="btn btn-secondary" style={{
                  justifyContent: 'flex-start',
                  padding: '12px 16px'
                }}>
                  <Users size={16} />
                  Manage Agents
                </button>
                <button className="btn btn-secondary" style={{
                  justifyContent: 'flex-start',
                  padding: '12px 16px'
                }}>
                  <Building2 size={16} />
                  Supplier Settings
                </button>
                <button className="btn btn-secondary" style={{
                  justifyContent: 'flex-start',
                  padding: '12px 16px'
                }}>
                  <Shield size={16} />
                  Security Settings
                </button>
                <button className="btn btn-secondary" style={{
                  justifyContent: 'flex-start',
                  padding: '12px 16px'
                }}>
                  <BarChart3 size={16} />
                  Generate Reports
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminConsole
