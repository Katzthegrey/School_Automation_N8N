import './FormInput.css';

const FormInput = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  onBlur,
  error, 
  icon,
  placeholder,
  required = false,
  options = [],
  rows = 4
}) => {
  const renderInput = () => {
    switch(type) {
      case 'select':
        return (
          <div className="input-wrapper">
            {icon && <i className={`fas ${icon} input-icon`}></i>}
            <select
              id={name}
              name={name}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              className={`form-input ${icon ? 'with-icon' : ''} ${error ? 'error' : ''}`}
            >
              <option value="">{placeholder || `Select ${label}`}</option>
              {options.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );

      case 'textarea':
        return (
          <div className="input-wrapper">
            {icon && <i className={`fas ${icon} input-icon textarea-icon`}></i>}
            <textarea
              id={name}
              name={name}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              className={`form-input ${icon ? 'with-icon' : ''} ${error ? 'error' : ''}`}
              placeholder={placeholder}
              rows={rows}
            />
          </div>
        );

      default:
        return (
          <div className="input-wrapper">
            {icon && <i className={`fas ${icon} input-icon`}></i>}
            <input
              id={name}
              type={type}
              name={name}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              className={`form-input ${icon ? 'with-icon' : ''} ${error ? 'error' : ''}`}
              placeholder={placeholder}
            />
          </div>
        );
    }
  };

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span className="required">*</span>}
      </label>
      
      {renderInput()}
      
      {error && (
        <div className="error-container">
          <i className="fas fa-exclamation-circle error-icon"></i>
          <span className="error-message">{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormInput;