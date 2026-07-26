// src/components/FeedbackForm/FeedbackForm.jsx
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import FormInput from '../FormInput/FormInput';
import StarRating from '../StarRating/StarRating';
import AlertMessage from '../AlertMessage/AlertMessage';
import { submitFeedback } from '../../services/api';
import { COURSES, INITIAL_FORM_VALUES } from '../../utils/constants';
import './FeedbackForm.css';

const FORM_STORAGE_KEY = 'feedbackFormData';

const saveToLocalStorage = (values) => {
  try {
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(values));
  } catch (error) {
    console.error('Failed to save form data:', error);
  }
};

const loadFromLocalStorage = () => {
  try {
    const saved = localStorage.getItem(FORM_STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_FORM_VALUES;
  } catch (error) {
    console.error('Failed to load form data:', error);
    return INITIAL_FORM_VALUES;
  }
};

const clearLocalStorage = () => {
  try {
    localStorage.removeItem(FORM_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear form data:', error);
  }
};

const FeedbackForm = () => {
  const [values, setValues] = useState(() => loadFromLocalStorage());
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    saveToLocalStorage(values);
  }, [values]);

  const validateField = (name, value) => {
    switch(name) {
      case 'studentName':
        if (!value.trim()) return 'Student name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email';
        return '';
      
      case 'courseName':
        if (!value) return 'Please select a course';
        return '';
      
      case 'rating':
        if (!value) return 'Please select a rating';
        return '';
      
      case 'feedbackMessage':
        if (!value.trim()) return 'Feedback message is required';
        if (value.trim().length < 10) return 'Minimum 10 characters required';
        return '';
      
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleRatingChange = (rating) => {
    setValues(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(values).forEach(key => {
      const error = validateField(key, values[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors before submitting');
      return;
    }

    setIsSubmitting(true);

    try {
      await submitFeedback({
        ...values,
        rating: Number(values.rating),
        submittedAt: new Date().toISOString()
      });
      
      setSubmittedName(values.studentName);
      setIsSubmitted(true);
      clearLocalStorage();
      toast.success('Feedback submitted successfully! 🎉');
    } catch (error) {
      toast.error(error.message || 'Failed to submit feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_FORM_VALUES);
    setErrors({});
    setIsSubmitted(false);
    setSubmittedName('');
    clearLocalStorage();
  };

  if (isSubmitted) {
    return (
      <div className="feedback-form-wrapper">
        <div className="form-card success-card">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <AlertMessage
            type="success"
            title="Thank You!"
            message={`Your feedback has been submitted successfully, ${submittedName}! We appreciate your input.`}
          />
          
          <div className="success-actions">
            <button onClick={handleReset} className="submit-another-btn">
              <i className="fas fa-redo"></i> Submit Another Feedback
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-form-wrapper">
      <div className="form-card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormInput
              label="Student Name"
              name="studentName"
              type="text"
              value={values.studentName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.studentName}
              icon="fa-user"
              placeholder="Enter your full name"
              required
            />

            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              icon="fa-envelope"
              placeholder="your.email@example.com"
              required
            />

            <FormInput
              label="Course Name"
              name="courseName"
              type="select"
              value={values.courseName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.courseName}
              icon="fa-book"
              options={COURSES}
              required
            />

            <div className="full-width">
              <StarRating
                value={values.rating}
                onChange={handleRatingChange}
                error={errors.rating}
              />
            </div>

            <div className="full-width">
              <FormInput
                label="Feedback Message"
                name="feedbackMessage"
                type="textarea"
                value={values.feedbackMessage}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.feedbackMessage}
                icon="fa-comment"
                placeholder="Tell us about your experience... (minimum 10 characters)"
                required
                rows={4}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i>
                  <span>Submit Feedback</span>
                </>
              )}
            </button>
          </div>

          <div className="form-footer">
            <p className="form-footer-text">
              <i className="fas fa-lock"></i> Your feedback is secure and anonymous
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;