import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="home-hero">
        <div className="container">
          <h1>Welcome to the E-Voting System</h1>
          <p className="home-subtitle">
            A secure, transparent, and efficient platform for democratic participation
          </p>
          {!user && (
            <div className="home-actions">
              <Link to="/register" className="btn btn-primary">
                Register to Vote
              </Link>
              <Link to="/login" className="btn btn-success">
                Login
              </Link>
            </div>
          )}
          {user && user.role === 'voter' && !user.hasVoted && (
            <div className="home-actions">
              <Link to="/dashboard" className="btn btn-primary">
                Cast Your Vote
              </Link>
            </div>
          )}
          {user && user.role === 'voter' && user.hasVoted && (
            <div className="home-message">
              <p>Thank you for voting! Your vote has been recorded.</p>
            </div>
          )}
        </div>
      </div>
      <div className="home-features">
        <div className="container">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🔒 Secure</h3>
              <p>Advanced encryption and authentication to protect your vote</p>
            </div>
            <div className="feature-card">
              <h3>✅ Transparent</h3>
              <p>Real-time results and audit trails for complete transparency</p>
            </div>
            <div className="feature-card">
              <h3>🚫 One Vote Per User</h3>
              <p>System ensures each voter can only cast one vote</p>
            </div>
            <div className="feature-card">
              <h3>👤 Privacy Protected</h3>
              <p>Your voting choices remain anonymous and confidential</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

