const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const { authenticate, isAdmin } = require('../middleware/auth');

// @route   GET /api/admin/results
// @desc    Get election results (Admin only)
// @access  Private/Admin
router.get('/results', authenticate, isAdmin, async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ voteCount: -1 });
    
    const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.voteCount, 0);
    
    const results = candidates.map(candidate => ({
      id: candidate._id,
      name: candidate.name,
      partyName: candidate.partyName,
      symbolUrl: candidate.symbolUrl,
      voteCount: candidate.voteCount,
      percentage: totalVotes > 0 ? ((candidate.voteCount / totalVotes) * 100).toFixed(2) : 0
    }));

    res.json({
      totalVotes,
      results
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/admin/voters
// @desc    Get list of all voters and their voting status (Admin only)
// @access  Private/Admin
router.get('/voters', authenticate, isAdmin, async (req, res) => {
  try {
    const voters = await User.find({ role: 'voter' })
      .select('name email hasVoted createdAt')
      .sort({ createdAt: -1 });

    const votersList = voters.map(voter => ({
      id: voter._id,
      name: voter.name,
      email: voter.email,
      votingStatus: voter.hasVoted ? 'Voted' : 'Not Voted',
      registeredAt: voter.createdAt
    }));

    const stats = {
      total: voters.length,
      voted: voters.filter(v => v.hasVoted).length,
      notVoted: voters.filter(v => !v.hasVoted).length
    };

    res.json({
      stats,
      voters: votersList
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

