import { useState, useEffect } from 'react';
import './AlertMessage.css';

const AlertMessage = ({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  autoClose = 0,
  show = true 
}) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    setIsVisible(show);
  }, [show]);

  useEffect(() => {
    if (autoClose > 0 && isVisible) {
      const timer = setTimeout(() => {
        handleClose();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  const alertConfig = {
    success: {
      icon: 'fa-circle-check',
      className: 'alert-success',
      defaultTitle: 'Success!'
    },
    error: {
      icon: 'fa-circle-xmark',
      className: 'alert-error',
      defaultTitle: 'Error!'
    },
    warning: {
      icon: 'fa-triangle-exclamation',
      className: 'alert-warning',
      defaultTitle: 'Warning!'
    },
    info: {
      icon: 'fa-circle-info',
      className: 'alert-info',
      defaultTitle: 'Information'
    }
  };

  const config = alertConfig[type] || alertConfig.info;

  return (
    <div className={`alert-container ${config.className}`} role="alert">
      <div className="alert-content">
        <i className={`fas ${config.icon} alert-icon`}></i>
        <div className="alert-text">
          <h4 className="alert-title">{title || config.defaultTitle}</h4>
          {message && <p className="alert-message">{message}</p>}
        </div>
      </div>
      
      <button 
        onClick={handleClose}
        className="alert-close-btn"
        aria-label="Close alert"
      >
        <i className="fas fa-times"></i>
      </button>
      
      {autoClose > 0 && (
        <div className="alert-progress-bar">
          <div 
            className="alert-progress-fill"
            style={{ animationDuration: `${autoClose}ms` }}
          />
        </div>
      )}
    </div>
  );
};

export default AlertMessage;