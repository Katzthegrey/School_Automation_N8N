import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <i className="fas fa-graduation-cap header-icon"></i>
        <div>
          <h1 className="header-title">Student Feedback Portal</h1>
          <p className="header-subtitle">Katz Training Academy</p>
        </div>
      </div>
    </header>
  );
};

export default Header;