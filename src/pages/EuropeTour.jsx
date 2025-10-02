import React from 'react'
import { MapPin, Calendar, Users, Star, Clock, Euro } from 'lucide-react'

const EuropeTour = () => {
  const tourHighlights = [
    'Visit 5 iconic European capitals',
    'Luxury 4-star accommodations',
    'Professional tour guide',
    'All transfers included',
    'Skip-the-line attraction tickets',
    'Traditional cuisine experiences'
  ]

  const itinerary = [
    {
      day: 1,
      city: 'Paris',
      country: 'France',
      activities: ['Arrival and hotel check-in', 'Evening Seine River cruise', 'Welcome dinner'],
      hotel: 'AC Hotel by Marriott Paris Le Bourget Airport'
    },
    {
      day: 2,
      city: 'Paris',
      country: 'France',
      activities: ['Eiffel Tower visit', 'Louvre Museum tour', 'Champs-Élysées shopping'],
      hotel: 'AC Hotel by Marriott Paris Le Bourget Airport'
    },
    {
      day: 3,
      city: 'Rome',
      country: 'Italy',
      activities: ['Flight to Rome', 'Colosseum and Roman Forum', 'Traditional Italian dinner'],
      hotel: 'Hotel Pantheon'
    },
    {
      day: 4,
      city: 'Rome',
      country: 'Italy',
      activities: ['Vatican City tour', 'Sistine Chapel visit', 'Trevi Fountain'],
      hotel: 'Hotel Pantheon'
    },
    {
      day: 5,
      city: 'Berlin',
      country: 'Germany',
      activities: ['Flight to Berlin', 'Brandenburg Gate', 'Berlin Wall Memorial'],
      hotel: 'Grand Hyatt Berlin'
    }
  ]

  return (
    <div style={{ padding: '40px 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        {/* Hero Section */}
        <div style={{
          background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
          borderRadius: '20px',
          padding: '60px 40px',
          color: 'white',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '800',
            marginBottom: '16px'
          }}>
            Grand European Adventure
          </h1>
          <p style={{
            fontSize: '20px',
            opacity: 0.9,
            marginBottom: '32px',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Experience the best of Europe with our premium 7-day tour package
          </p>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
            flexWrap: 'wrap',
            marginBottom: '32px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={20} />
              <span>7 Days</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} />
              <span>5 Cities</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} />
              <span>Max 20 People</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star size={20} />
              <span>4.9/5 Rating</span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              fontSize: '36px',
              fontWeight: '800'
            }}>
              From €2,499
            </div>
            <div style={{
              fontSize: '16px',
              opacity: 0.8
            }}>
              per person
            </div>
          </div>
        </div>

        <div className="grid grid-2" style={{ alignItems: 'start' }}>
          {/* Left Column */}
          <div>
            {/* Tour Highlights */}
            <div className="card p-6 mb-6">
              <h2 style={{
                fontSize: '24px',
                fontWeight: '700',
                marginBottom: '20px',
                color: '#1e293b'
              }}>
                Tour Highlights
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {tourHighlights.map((highlight, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#10b981',
                      flexShrink: 0
                    }} />
                    <span style={{ color: '#374151' }}>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Details */}
            <div className="card p-6">
              <h2 style={{
                fontSize: '24px',
                fontWeight: '700',
                marginBottom: '20px',
                color: '#1e293b'
              }}>
                Pricing Details
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Double/Twin Room</span>
                  <span style={{ fontWeight: '700', color: '#10b981' }}>€2,499</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Triple Room</span>
                  <span style={{ fontWeight: '700', color: '#10b981' }}>€2,299</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Child (with bed)</span>
                  <span style={{ fontWeight: '700', color: '#f59e0b' }}>€1,899</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Child (no bed)</span>
                  <span style={{ fontWeight: '700', color: '#f59e0b' }}>€1,499</span>
                </div>
              </div>

              <div style={{
                marginTop: '24px',
                padding: '20px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '14px', marginBottom: '8px', opacity: 0.9 }}>
                  Special Offer - Book Now!
                </div>
                <div style={{ fontSize: '18px', fontWeight: '700' }}>
                  Save €200 on Early Bird Booking
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Itinerary */}
          <div className="card p-6">
            <h2 style={{
              fontSize: '24px',
              fontWeight: '700',
              marginBottom: '20px',
              color: '#1e293b'
            }}>
              Detailed Itinerary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {itinerary.map((day, index) => (
                <div key={index} style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '20px',
                  background: '#fafbfc'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '16px'
                  }}>
                    <div style={{
                      background: '#3b82f6',
                      color: 'white',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </div>
                    <div>
                      <div style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        color: '#1e293b'
                      }}>
                        {day.city}, {day.country}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#374151',
                      marginBottom: '8px'
                    }}>
                      Activities:
                    </div>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}>
                      {day.activities.map((activity, actIndex) => (
                        <li key={actIndex} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '14px',
                          color: '#64748b'
                        }}>
                          <Clock size={12} style={{ color: '#94a3b8' }} />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#059669',
                    fontWeight: '600'
                  }}>
                    <MapPin size={14} />
                    {day.hotel}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '32px',
              textAlign: 'center'
            }}>
              <button className="btn btn-primary" style={{
                fontSize: '16px',
                padding: '16px 32px',
                width: '100%'
              }}>
                Book This Tour Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EuropeTour
