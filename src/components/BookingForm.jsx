import React, { useState } from 'react'
import { Plus, Calendar, MapPin, Users, Trash2 } from 'lucide-react'
import { hotelData } from '../data/hotelData'

const BookingForm = () => {
  const [formData, setFormData] = useState({
    agentName: '',
    tourName: '',
    adults: 1,
    children: 0,
    travelDate: '',
    countries: [
      {
        id: 1,
        country: '',
        city: '',
        checkIn: '',
        checkOut: '',
        hotel: '',
        transfer: '',
        sightseeing: '',
        attractionTickets: '',
        trains: '',
        ferries: '',
        meals: ''
      }
    ]
  })

  const countries = [...new Set(hotelData.map(hotel => hotel.country))].sort()
  
  const getCitiesForCountry = (country) => {
    return [...new Set(hotelData.filter(hotel => hotel.country === country).map(hotel => hotel.city))].sort()
  }

  const getHotelsForCity = (country, city) => {
    return hotelData.filter(hotel => hotel.country === country && hotel.city === city)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCountryChange = (index, field, value) => {
    const updatedCountries = [...formData.countries]
    updatedCountries[index] = {
      ...updatedCountries[index],
      [field]: value
    }
    
    // Reset dependent fields when country changes
    if (field === 'country') {
      updatedCountries[index].city = ''
      updatedCountries[index].hotel = ''
    }
    
    // Reset hotel when city changes
    if (field === 'city') {
      updatedCountries[index].hotel = ''
    }
    
    setFormData(prev => ({
      ...prev,
      countries: updatedCountries
    }))
  }

  const addCountry = () => {
    const newCountry = {
      id: Date.now(),
      country: '',
      city: '',
      checkIn: '',
      checkOut: '',
      hotel: '',
      transfer: '',
      sightseeing: '',
      attractionTickets: '',
      trains: '',
      ferries: '',
      meals: ''
    }
    
    setFormData(prev => ({
      ...prev,
      countries: [...prev.countries, newCountry]
    }))
  }

  const removeCountry = (index) => {
    if (formData.countries.length > 1) {
      const updatedCountries = formData.countries.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        countries: updatedCountries
      }))
    }
  }

  const handleSubmit = (action) => {
    console.log(`${action} submitted:`, formData)
    // Here you would typically send the data to your backend
    alert(`${action} created successfully!`)
  }

  return (
    <div className="card p-6">
      <div style={{
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        color: 'white',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '32px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
          Create New Booking
        </h2>
        <p style={{ opacity: 0.9 }}>
          Fill in the details to generate your travel quotation
        </p>
      </div>

      {/* Basic Information */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: '700',
          marginBottom: '20px',
          color: '#1e293b'
        }}>
          Basic Information
        </h3>
        
        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">Agent Name *</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter agent name"
              value={formData.agentName}
              onChange={(e) => handleInputChange('agentName', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Tour/Trip Name *</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter tour name"
              value={formData.tourName}
              onChange={(e) => handleInputChange('tourName', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-3">
          <div className="form-group">
            <label className="form-label">Adults</label>
            <input
              type="number"
              className="form-input"
              min="1"
              value={formData.adults}
              onChange={(e) => handleInputChange('adults', parseInt(e.target.value))}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Children</label>
            <input
              type="number"
              className="form-input"
              min="0"
              value={formData.children}
              onChange={(e) => handleInputChange('children', parseInt(e.target.value))}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Travel Date *</label>
            <input
              type="date"
              className="form-input"
              value={formData.travelDate}
              onChange={(e) => handleInputChange('travelDate', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Countries & Services */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#1e293b'
          }}>
            Countries & Services
          </h3>
          <button
            type="button"
            className="btn btn-success"
            onClick={addCountry}
            style={{ fontSize: '14px', padding: '8px 16px' }}
          >
            <Plus size={16} />
            Add Country
          </button>
        </div>

        {formData.countries.map((country, index) => (
          <div key={country.id} className="card" style={{
            padding: '24px',
            marginBottom: '20px',
            border: '2px solid #e5e7eb'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px'
            }}>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1e293b'
              }}>
                Country {index + 1}
              </h4>
              {formData.countries.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeCountry(index)}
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
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  value={country.country}
                  onChange={(e) => handleCountryChange(index, 'country', e.target.value)}
                >
                  <option value="">Select Country</option>
                  {countries.map(countryName => (
                    <option key={countryName} value={countryName}>{countryName}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <select
                  className="form-select"
                  value={country.city}
                  onChange={(e) => handleCountryChange(index, 'city', e.target.value)}
                  disabled={!country.country}
                >
                  <option value="">Select City</option>
                  {country.country && getCitiesForCountry(country.country).map(cityName => (
                    <option key={cityName} value={cityName}>{cityName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Check-in Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={country.checkIn}
                  onChange={(e) => handleCountryChange(index, 'checkIn', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Check-out Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={country.checkOut}
                  onChange={(e) => handleCountryChange(index, 'checkOut', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Hotel</label>
                <select
                  className="form-select"
                  value={country.hotel}
                  onChange={(e) => handleCountryChange(index, 'hotel', e.target.value)}
                  disabled={!country.city}
                >
                  <option value="">Select Hotel</option>
                  {country.city && getHotelsForCity(country.country, country.city).map(hotel => (
                    <option key={hotel.hotel_name} value={hotel.hotel_name}>
                      {hotel.hotel_name} - €{hotel.dbl_per_person_per_night}/night
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Transfer</label>
                <select
                  className="form-select"
                  value={country.transfer}
                  onChange={(e) => handleCountryChange(index, 'transfer', e.target.value)}
                >
                  <option value="">Select Transfer</option>
                  <option value="private">Private Transfer</option>
                  <option value="shared">Shared Transfer</option>
                  <option value="public">Public Transport</option>
                </select>
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Sightseeing</label>
                <select
                  className="form-select"
                  value={country.sightseeing}
                  onChange={(e) => handleCountryChange(index, 'sightseeing', e.target.value)}
                >
                  <option value="">Select Sightseeing</option>
                  <option value="guided">Guided Tour</option>
                  <option value="self">Self Guided</option>
                  <option value="group">Group Tour</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Attraction Tickets</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter attraction tickets"
                  value={country.attractionTickets}
                  onChange={(e) => handleCountryChange(index, 'attractionTickets', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-3">
              <div className="form-group">
                <label className="form-label">Trains</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter train details"
                  value={country.trains}
                  onChange={(e) => handleCountryChange(index, 'trains', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ferries</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter ferry details"
                  value={country.ferries}
                  onChange={(e) => handleCountryChange(index, 'ferries', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Meals</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter meal preferences"
                  value={country.meals}
                  onChange={(e) => handleCountryChange(index, 'meals', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => handleSubmit('Itinerary')}
        >
          Create Itinerary
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => handleSubmit('Quotation')}
        >
          Create Quotation
        </button>
        <button
          type="button"
          className="btn btn-success"
          onClick={() => handleSubmit('Services')}
        >
          Confirm Services
        </button>
      </div>
    </div>
  )
}

export default BookingForm
