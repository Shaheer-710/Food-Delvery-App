import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './reservaton.css';

const Reservation = () => {
  const navigate = useNavigate();
  const [reservationData, setReservationData] = useState({
    base: '',
    pages: '',
    reservationDay: '',
    kind: '',
    name: '',
    email: '',
    phone: '',
    guests: '1',
    specialRequests: ''
  });

  const handleChange = (e) => {
    setReservationData({
      ...reservationData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation submitted:', reservationData);
    alert('Reservation booked successfully! We look forward to serving you.');
    navigate('/');
  };

  return (
    <div className="reservation-section">
      <div className="reservation-container">
        <h1 className="reservation-title">RESERVATIONS</h1>
        <p className="reservation-subtitle">
          Book your table online now
        </p>

        <form onSubmit={handleSubmit} className="reservation-form">
          {/* Base Selection */}
          <div className="form-group">
            <label className="form-label">BASE</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="base"
                  value="indoor"
                  checked={reservationData.base === 'indoor'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Indoor
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="base"
                  value="outdoor"
                  checked={reservationData.base === 'outdoor'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Outdoor
              </label>
            </div>
          </div>

          {/* Pages Selection */}
          <div className="form-group">
            <label className="form-label">PAGES</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="pages"
                  value="lunch"
                  checked={reservationData.pages === 'lunch'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Lunch
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="pages"
                  value="dinner"
                  checked={reservationData.pages === 'dinner'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Dinner
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="pages"
                  value="brunch"
                  checked={reservationData.pages === 'brunch'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Brunch
              </label>
            </div>
          </div>

          {/* Reservation Day */}
          <div className="form-group">
            <label className="form-label">RESERVATION DAY</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="reservationDay"
                  value="today"
                  checked={reservationData.reservationDay === 'today'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Today
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="reservationDay"
                  value="tomorrow"
                  checked={reservationData.reservationDay === 'tomorrow'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Tomorrow
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="reservationDay"
                  value="weekend"
                  checked={reservationData.reservationDay === 'weekend'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Weekend
              </label>
            </div>
          </div>

          {/* Kind Selection */}
          <div className="form-group">
            <label className="form-label">KIND</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="kind"
                  value="family"
                  checked={reservationData.kind === 'family'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Family
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="kind"
                  value="business"
                  checked={reservationData.kind === 'business'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Business
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="kind"
                  value="romantic"
                  checked={reservationData.kind === 'romantic'}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                Romantic
              </label>
            </div>
          </div>

          {/* Additional Information */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={reservationData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={reservationData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone" className="form-label">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={reservationData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="guests" className="form-label">Number of Guests</label>
              <select
                id="guests"
                name="guests"
                value={reservationData.guests}
                onChange={handleChange}
                className="form-select"
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="specialRequests" className="form-label">
              Special Requests
            </label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              value={reservationData.specialRequests}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Any special requests or dietary requirements?"
              rows="3"
            />
          </div>

          <button type="submit" className="reservation-submit-btn">
            Book Reservation
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservation;