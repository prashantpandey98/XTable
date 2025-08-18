import React,{useState} from 'react'
import './Modal.css';

function Modal({ isOpen, onClose }) {

      const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    dob: ''
  });

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e) => {
      e.preventDefault();

      if (!validateEmail(formData.email)) {
      alert('Invalid email. Please check your email address.');
      return;
    }
    
    if (formData.phone.toString().length !== 10 || !/^\d+$/.test(formData.phone)) {
      alert('Invalid phone number. Please enter a 10-digit phone number.');
      return;
    }
    
    if (new Date(formData.dob) > new Date()) {
      alert('Invalid date of birth. Date of birth cannot be in the future.');
      return;
    }
    
      console.log(formData);
      setFormData({
           username: '',
    email: '',
    phone: '',
    dob: ''
      })
  };

    if (!isOpen) return null;
    
 return (
    <div className="modal">
      <div className="modal-content">
        <h2 className="modal-title">Fill Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dob">Date of Birth:</label>
            <div className="dob-format">dd - mm - yyyy</div>
            <input
              type="date"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="submit-button">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal
