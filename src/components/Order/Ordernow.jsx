import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OrderNow.css';

const OrderNow = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    product: '',
    email: '',
    phone: '',
    quantity: 1,
    specialInstructions: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order submitted:', formData);
    alert('Order placed successfully! We will contact you soon.');
    navigate('/');
  };

  return (
    <div className="ordernow-section">
      <div className="ordernow-container">
        <h1 className="ordernow-title">Place Your Order</h1>
        <p className="ordernow-subtitle">
          Crack into deliciousness! Fill out the form below to place your order.
        </p>

        <form onSubmit={handleSubmit} className="ordernow-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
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
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity" className="form-label">Quantity</label>
              <select
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="form-select"
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="product" className="form-label">Product Name</label>
            <input
              type="text"
              id="product"
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter the product name you want to order"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="specialInstructions" className="form-label">
              Special Instructions
            </label>
            <textarea
              id="specialInstructions"
              name="specialInstructions"
              value={formData.specialInstructions}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Any special requests or dietary requirements?"
              rows="4"
            />
          </div>

          <button type="submit" className="ordernow-submit-btn">
            Place Order Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderNow;