import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [results, setResults] = useState(null);
  const [voters, setVoters] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('results');
  const [newCandidate, setNewCandidate] = useState({ name: '', partyName: '', symbolUrl: '' });
  const [editingCandidate, setEditingCandidate] = useState(null);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  const fetchData = useCallback(async () => {
    try {
      const [resultsRes, votersRes, candidatesRes] = await Promise.all([
        api.get('/admin/results'),
        api.get('/admin/voters'),
        api.get('/candidates')
      ]);
      setResults(resultsRes.data);
      setVoters(votersRes.data);
      setCandidates(candidatesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchData();
      const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
      return () => clearInterval(interval);
    }
  }, [user, fetchData]);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/candidates', newCandidate);
      setNewCandidate({ name: '', partyName: '', symbolUrl: '' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add candidate');
    }
  };

  const handleUpdateCandidate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/candidates/${editingCandidate._id}`, editingCandidate);
      setEditingCandidate(null);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update candidate');
    }
  };

  const handleDeleteCandidate = async (id) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      try {
        await api.delete(`/candidates/${id}`);
        fetchData();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete candidate');
      }
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage election and view real-time results</p>
      </div>

      <div className="admin-tabs">
        <button
          className={activeTab === 'results' ? 'active' : ''}
          onClick={() => setActiveTab('results')}
        >
          Results
        </button>
        <button
          className={activeTab === 'voters' ? 'active' : ''}
          onClick={() => setActiveTab('voters')}
        >
          Voters
        </button>
        <button
          className={activeTab === 'candidates' ? 'active' : ''}
          onClick={() => setActiveTab('candidates')}
        >
          Manage Candidates
        </button>
      </div>

      {activeTab === 'results' && results && (
        <div className="admin-section">
          <div className="card">
            <h2>Election Results</h2>
            <div className="results-summary">
              <p><strong>Total Votes:</strong> {results.totalVotes}</p>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={results.results}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="voteCount" fill="#007bff" />
              </BarChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={results.results}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="voteCount"
                >
                  {results.results.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="results-table">
              <table>
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Party</th>
                    <th>Votes</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {results.results.map((result) => (
                    <tr key={result.id}>
                      <td>{result.name}</td>
                      <td>{result.partyName}</td>
                      <td>{result.voteCount}</td>
                      <td>{result.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'voters' && voters && (
        <div className="admin-section">
          <div className="card">
            <h2>Voter Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Voters</h3>
                <p className="stat-number">{voters.stats.total}</p>
              </div>
              <div className="stat-card">
                <h3>Voted</h3>
                <p className="stat-number success">{voters.stats.voted}</p>
              </div>
              <div className="stat-card">
                <h3>Not Voted</h3>
                <p className="stat-number warning">{voters.stats.notVoted}</p>
              </div>
            </div>
            <h3>Voter List</h3>
            <div className="voters-table-container">
              <table className="voters-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Registered At</th>
                  </tr>
                </thead>
                <tbody>
                  {voters.voters.map((voter) => (
                    <tr key={voter.id}>
                      <td>{voter.name}</td>
                      <td>{voter.email}</td>
                      <td>
                        <span className={`status-badge ${voter.votingStatus === 'Voted' ? 'voted' : 'not-voted'}`}>
                          {voter.votingStatus}
                        </span>
                      </td>
                      <td>{new Date(voter.registeredAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'candidates' && (
        <div className="admin-section">
          <div className="card">
            <h2>Manage Candidates</h2>
            {!editingCandidate ? (
              <form onSubmit={handleAddCandidate} className="candidate-form">
                <h3>Add New Candidate</h3>
                <div className="form-group">
                  <label>Candidate Name</label>
                  <input
                    type="text"
                    value={newCandidate.name}
                    onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Party Name</label>
                  <input
                    type="text"
                    value={newCandidate.partyName}
                    onChange={(e) => setNewCandidate({ ...newCandidate, partyName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Symbol URL (optional)</label>
                  <input
                    type="text"
                    value={newCandidate.symbolUrl}
                    onChange={(e) => setNewCandidate({ ...newCandidate, symbolUrl: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">Add Candidate</button>
              </form>
            ) : (
              <form onSubmit={handleUpdateCandidate} className="candidate-form">
                <h3>Edit Candidate</h3>
                <div className="form-group">
                  <label>Candidate Name</label>
                  <input
                    type="text"
                    value={editingCandidate.name}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Party Name</label>
                  <input
                    type="text"
                    value={editingCandidate.partyName}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, partyName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Symbol URL</label>
                  <input
                    type="text"
                    value={editingCandidate.symbolUrl || ''}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, symbolUrl: e.target.value })}
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">Update Candidate</button>
                  <button type="button" className="btn btn-danger" onClick={() => setEditingCandidate(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
            <h3>Existing Candidates</h3>
            <div className="candidates-list">
              {candidates.map((candidate) => (
                <div key={candidate._id} className="candidate-item">
                  <div>
                    <h4>{candidate.name}</h4>
                    <p>{candidate.partyName}</p>
                    <p className="vote-count">Votes: {candidate.voteCount}</p>
                  </div>
                  <div className="candidate-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => setEditingCandidate(candidate)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteCandidate(candidate._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

