const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Candidate = require('../models/Candidate');
const { authenticate, isAdmin } = require('../middleware/auth');

// @route   GET /api/candidates
// @desc    Get all candidates
// @access  Public (or Protected - adjust as needed)
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ name: 1 });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/candidates
// @desc    Add a new candidate (Admin only)
// @access  Private/Admin
router.post('/', authenticate, isAdmin, [
  body('name').trim().notEmpty().withMessage('Candidate name is required'),
  body('partyName').trim().notEmpty().withMessage('Party name is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, partyName, symbolUrl } = req.body;

    const candidate = new Candidate({
      name,
      partyName,
      symbolUrl: symbolUrl || ''
    });

    await candidate.save();
    res.status(201).json({ message: 'Candidate added successfully', candidate });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/candidates/:id
// @desc    Update a candidate (Admin only)
// @access  Private/Admin
router.put('/:id', authenticate, isAdmin, [
  body('name').optional().trim().notEmpty().withMessage('Candidate name cannot be empty'),
  body('partyName').optional().trim().notEmpty().withMessage('Party name cannot be empty')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, partyName, symbolUrl } = req.body;
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    if (name) candidate.name = name;
    if (partyName) candidate.partyName = partyName;
    if (symbolUrl !== undefined) candidate.symbolUrl = symbolUrl;

    await candidate.save();
    res.json({ message: 'Candidate updated successfully', candidate });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/candidates/:id
// @desc    Delete a candidate (Admin only)
// @access  Private/Admin
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    await candidate.deleteOne();
    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

