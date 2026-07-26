import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header/Header';
import FeedbackForm from './components/FeedbackForm/FeedbackForm';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      
      <Header />
      
      <main className="main-content">
        <div className="hero-gradient"></div>
        <div className="corner-trapezoid corner-trapezoid--tl"></div>
        <div className="corner-trapezoid corner-trapezoid--br"></div>
        <div className="deco-dot deco-dot--1"></div>
        <div className="deco-dot deco-dot--2"></div>

        <div className="split-container">
          <div className="left-panel">
            <div className="left-panel-content">
              <div className="form-wrapper">
                <div className="form-header">
                  <h2>Share Your Feedback</h2>
                  <p>Help us improve our training programs</p>
                </div>
                <FeedbackForm />
              </div>
            </div>
          </div>
          
          {/* Right Side - Woman Image from Banner */}
          <div className="right-panel">
            <img 
              src="/design-banner.png" 
              alt="Design" 
              className="woman-image"
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;