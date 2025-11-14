import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Dashboard.css';

const VotingDashboard = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user?.hasVoted) {
      navigate('/');
      return;
    }
    fetchCandidates();
  }, [user, navigate]);

  const fetchCandidates = async () => {
    try {
      const response = await api.get('/candidates');
      setCandidates(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to load candidates');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async () => {
    if (!selectedCandidate) {
      setMessage('Please select a candidate to vote for');
      return;
    }

    setVoting(true);
    setMessage('');

    try {
      const response = await api.post('/vote', {
        candidateId: selectedCandidate
      });
      
      setMessage('Vote cast successfully!');
      updateUser({ ...user, hasVoted: true });
      
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to cast vote');
    } finally {
      setVoting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">Loading candidates...</div>
      </div>
    );
  }

  if (user?.hasVoted) {
    return (
      <div className="container">
        <div className="card">
          <h2>You have already voted</h2>
          <p>Thank you for participating in the election.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Voting Dashboard</h1>
        <p>Select a candidate and cast your vote. You can only vote once.</p>
      </div>

      {message && (
        <div className={`message ${message.includes('success') ? 'success-message' : 'error-message'}`}>
          {message}
        </div>
      )}

      {candidates.length === 0 ? (
        <div className="card">
          <p>No candidates available at the moment.</p>
        </div>
      ) : (
        <>
          <div className="candidates-grid">
            {candidates.map((candidate) => (
              <div
                key={candidate._id}
                className={`candidate-card ${selectedCandidate === candidate._id ? 'selected' : ''}`}
                onClick={() => setSelectedCandidate(candidate._id)}
              >
                {candidate.symbolUrl && (
                  <img src={candidate.symbolUrl} alt={candidate.partyName} className="candidate-symbol" />
                )}
                <h3>{candidate.name}</h3>
                <p className="party-name">{candidate.partyName}</p>
              </div>
            ))}
          </div>

          <div className="vote-action">
            <button
              onClick={handleVote}
              className="btn btn-success btn-large"
              disabled={!selectedCandidate || voting}
            >
              {voting ? 'Casting Vote...' : 'Cast Vote'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default VotingDashboard;

