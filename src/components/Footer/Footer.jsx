import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          Built with <i className="fas fa-heart footer-heart"></i> 
          using React & n8n Workflow Automation
        </p>
        <p className="footer-copyright">
          &copy; {currentYear} Student Feedback System. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;