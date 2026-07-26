import { useState } from 'react';
import './StarRating.css';

const StarRating = ({ value, onChange, error }) => {
  const [hoverValue, setHoverValue] = useState(0);

  const ratingLabels = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  };

  const emojis = {
    1: '😞',
    2: '😕',
    3: '😊',
    4: '😄',
    5: '🤩'
  };

  const currentValue = hoverValue || value || 0;

  return (
    <div className="star-rating-wrapper">
      <label className="rating-label">
        Rating <span className="required">*</span>
      </label>
      
      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-btn ${star <= currentValue ? 'active' : ''}`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(0)}
            aria-label={`${star} star${star !== 1 ? 's' : ''}`}
          >
            <i className={`${star <= currentValue ? 'fas' : 'far'} fa-star star-icon`}></i>
          </button>
        ))}
        
        {currentValue > 0 && (
          <span className="rating-emoji" aria-hidden="true">
            {emojis[currentValue]}
          </span>
        )}
      </div>

      {currentValue > 0 && (
        <div className="rating-text">
          {ratingLabels[currentValue]}
        </div>
      )}

      {error && (
        <div className="rating-error">
          <i className="fas fa-exclamation-circle"></i>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default StarRating;