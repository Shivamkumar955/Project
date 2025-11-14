const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Vote = require('../models/Vote');
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const { authenticate, checkVoteStatus } = require('../middleware/auth');

// @route   POST /api/vote
// @desc    Cast a vote
// @access  Private
router.post('/', authenticate, checkVoteStatus, [
  body('candidateId').notEmpty().withMessage('Candidate ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { candidateId } = req.body;
    const userId = req.user._id;

    // Verify candidate exists
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // Check if user has already voted (double-check at application level)
    const existingVote = await Vote.findOne({ user: userId });
    if (existingVote) {
      return res.status(400).json({ message: 'You have already voted' });
    }

    // Create vote record
    const vote = new Vote({
      user: userId,
      candidate: candidateId
    });

    await vote.save();

    // Update user's hasVoted status
    await User.findByIdAndUpdate(userId, { hasVoted: true });

    // Increment candidate's vote count
    candidate.voteCount += 1;
    await candidate.save();

    res.status(201).json({ 
      message: 'Vote cast successfully',
      vote: {
        id: vote._id,
        candidate: candidate.name,
        timestamp: vote.timestamp
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already voted' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

