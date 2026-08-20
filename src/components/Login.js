import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';
import './MultiStepForm.css';
import { FaUserCircle, FaPhoneAlt, FaArrowRight } from 'react-icons/fa';
import vetriLogo from '../images/vetri-logo.svg';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Login fields
    phone: '',
    // Register fields
    fullName: '',
    age: '',
    gender: '',
    country: 'India',
    city: '',
    district: '',
    disorderType: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const steps = [
    { number: 1, title: 'Personal Info' },
    { number: 2, title: 'Location' },
    { number: 3, title: 'Contact' }
  ];

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let v = value;

    // Restrict phone to digits only and max 10
    if (name === 'phone') {
      v = v.replace(/\D/g, '').slice(0, 10);
    }
    // Restrict age to digits only and max 2 chars
    if (name === 'age') {
      v = v.replace(/\D/g, '').slice(0, 2);
    }

    setFormData(prev => ({
      ...prev,
      [name]: v
    }));
  };

  const validateCurrentStep = () => {
    const newErrors = {};
    const isTenDigitPhone = /^\d{10}$/.test(formData.phone);
    const ageNum = Number(formData.age);

    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.age) newErrors.age = 'Age is required';
      else if (!Number.isInteger(ageNum) || ageNum < 3 || ageNum > 18) newErrors.age = 'Age must be between 3 and 18';
      if (!formData.gender) newErrors.gender = 'Gender is required';
    } else if (currentStep === 2) {
      if (!formData.country) newErrors.country = 'Country is required';
      if (!formData.city) newErrors.city = 'City is required';
      if (!formData.district) newErrors.district = 'District is required';
    } else if (currentStep === 3) {
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!isTenDigitPhone) newErrors.phone = 'Phone must be exactly 10 digits';
      if (!formData.disorderType) newErrors.disorderType = 'Type of disorder is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForm = () => {
    const newErrors = {};
    const isTenDigitPhone = /^\d{10}$/.test(formData.phone);
    const ageNum = Number(formData.age);

    if (isLogin) {
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!isTenDigitPhone) newErrors.phone = 'Phone must be exactly 10 digits';
    } else {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.age) newErrors.age = 'Age is required';
      else if (!Number.isInteger(ageNum) || ageNum < 3 || ageNum > 18) newErrors.age = 'Age must be between 3 and 18';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.country) newErrors.country = 'Country is required';
      if (!formData.city) newErrors.city = 'City is required';
      if (!formData.district) newErrors.district = 'District is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!isTenDigitPhone) newErrors.phone = 'Phone must be exactly 10 digits';
      if (!formData.disorderType) newErrors.disorderType = 'Type of disorder is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      if (validateForm()) {
        try {
          setIsSubmitting(true);
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          console.log('Login submitted with phone:', { phone: formData.phone });
          navigate('/instructions');
        } catch (error) {
          console.error('Login error:', error);
        } finally {
          setIsSubmitting(false);
        }
      }
    } else {
      if (currentStep < steps.length) {
        if (validateCurrentStep()) {
          nextStep();
        }
      } else {
        if (validateForm()) {
          try {
            setIsSubmitting(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log('Registration submitted:', {
              ...formData
            });
            // Show success message and switch to login
            setIsLogin(true);
            setCurrentStep(1);
          } catch (error) {
            console.error('Registration error:', error);
          } finally {
            setIsSubmitting(false);
          }
        }
      }
    }
  };

  return (
    <div className="login-page">
      <div className="decorative-corner top-left"></div>
      <div className="decorative-corner top-right"></div>
      <div className="decorative-corner bottom-right"></div>

      <div className="login-container">
        <div className="login-header">
          <img src={vetriLogo} alt="Vetri Logo" className="logo" />
          <h1>Vetri <span>Tamil App</span></h1>
          <p>Let the joyful journey of learning Tamil begin!</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            <FaUserCircle className="tab-icon" />
            <span>Login</span>
          </button>
          <button
            className={`tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            <FaUserCircle className="tab-icon" />
            <span>Register</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={`auth-form ${isLogin ? 'login-form' : 'register-form'}`}>
          {isLogin ? (
            // Login Form
            <div className="form-content">
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-container">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className={errors.phone ? 'error' : ''}
                    inputMode="numeric"
                    pattern="\d{10}"
                    maxLength={10}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
              <button type="submit" className="auth-button primary">
                <span>Continue with Phone</span>
                <FaArrowRight className="button-icon" />
              </button>
              <p className="form-footer">
                Don't have an account?{' '}
                <button type="button" onClick={() => setIsLogin(false)} className="text-button">
                  Sign up
                </button>
              </p>
            </div>
          ) : (
            // Registration Form
            <div className="form-content">
              <div className="form-header">
                <h2 className="form-title">Create Your Account</h2>
                <p className="form-subtitle">Join Vetri Tamil App and start your learning journey</p>

                <div className="progress-steps">
                  {steps.map((step, index) => (
                    <div key={step.number} className={`step ${currentStep === step.number ? 'active' : ''} ${currentStep > step.number ? 'completed' : ''}`}>
                      <div className="step-number">
                        {currentStep > step.number ? (
                          <span className="checkmark">✓</span>
                        ) : (
                          step.number
                        )}
                      </div>
                      <div className="step-title">{step.title}</div>
                      {index < steps.length - 1 && <div className="step-connector"></div>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-sections-wrapper">
                {/* Step 1: Personal Information */}
                <div className={`form-section ${currentStep === 1 ? 'active' : ''}`}>
                  <h3 className="section-title">Personal Information</h3>
                  <p className="section-subtitle">Tell us about yourself</p>

                  <div className="form-group floating">
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={errors.fullName ? 'error' : ''}
                      placeholder=" "
                    />
                    <label>Full Name</label>
                    {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group floating" style={{flex: 1}}>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        className={errors.age ? 'error' : ''}
                        placeholder=" "
                      />
                      <label>Age</label>
                      {errors.age && <span className="error-message">{errors.age}</span>}
                    </div>

                    <div className="form-group floating" style={{flex: 1.5}}>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className={errors.gender ? 'error' : ''}
                      >
                        <option value=""></option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                      <label>Gender</label>
                      {errors.gender && <span className="error-message">{errors.gender}</span>}
                    </div>
                  </div>
                </div>

                {/* Step 2: Location Information */}
                <div className={`form-section ${currentStep === 2 ? 'active' : ''}`}>
                  <h3 className="section-title">Location Information</h3>
                  <p className="section-subtitle">Where are you located?</p>

                  <div className="form-group floating">
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className={errors.country ? 'error' : ''}
                      placeholder=" "
                    />
                    <label>Country</label>
                    {errors.country && <span className="error-message">{errors.country}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group floating" style={{flex: 1}}>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={errors.city ? 'error' : ''}
                        placeholder=" "
                      />
                      <label>City</label>
                      {errors.city && <span className="error-message">{errors.city}</span>}
                    </div>

                    <div className="form-group floating" style={{flex: 1}}>
                      <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleChange}
                        className={errors.district ? 'error' : ''}
                        placeholder=" "
                      />
                      <label>District</label>
                      {errors.district && <span className="error-message">{errors.district}</span>}
                    </div>
                  </div>
                </div>

                {/* Step 3: Contact and Additional Info */}
                <div className={`form-section ${currentStep === 3 ? 'active' : ''}`}>
                  <h3 className="section-title">Contact Information</h3>
                  <p className="section-subtitle">How can we reach you?</p>

                  <div className="form-group floating with-icon">
                    <FaPhoneAlt className="input-icon" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? 'error' : ''}
                      placeholder=" "
                      inputMode="numeric"
                      pattern="\d{10}"
                      maxLength={10}
                    />
                    <label>Phone Number</label>
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>

                  <div className="form-group floating">
                    <input
                      type="text"
                      name="disorderType"
                      value={formData.disorderType}
                      onChange={handleChange}
                      className={errors.disorderType ? 'error' : ''}
                      placeholder=" "
                    />
                    <label>Type of Speech Disorder</label>
                    {errors.disorderType && <span className="error-message">{errors.disorderType}</span>}
                  </div>
                </div>
              </div>

              <div className="form-actions">
                {currentStep > 1 && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={prevStep}
                    disabled={isSubmitting}
                  >
                    Back
                  </button>
                )}

                <button
                  type="submit"
                  className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="spinner"></span>
                  ) : currentStep === steps.length ? (
                    'Create Account'
                  ) : (
                    'Continue'
                  )}
                  {!isSubmitting && <FaArrowRight className="button-icon" />}
                </button>
              </div>

              <p className="form-footer">
                Already have an account?{' '}
                <button type="button" onClick={() => setIsLogin(true)} className="text-button">
                  Sign in
                </button>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
