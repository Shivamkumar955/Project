const mongoose = require('mongoose');
const Candidate = require('../models/Candidate');
require('dotenv').config();

const createCandidate = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/evoting');

    console.log('Connected to MongoDB');

    // Get candidate data from command line arguments or use defaults
    const args = process.argv.slice(2);
    const candidateData = {
      name: args[0] || 'John Doe',
      partyName: args[1] || 'Democratic Party',
      symbolUrl: args[2] || ''
    };

    // Check if candidate already exists
    const existingCandidate = await Candidate.findOne({ 
      name: candidateData.name,
      partyName: candidateData.partyName
    });

    if (existingCandidate) {
      console.log('Candidate already exists:', candidateData.name);
      process.exit(0);
    }

    // Create candidate
    const candidate = new Candidate(candidateData);
    await candidate.save();

    console.log('Candidate created successfully!');
    console.log('Name:', candidate.name);
    console.log('Party:', candidate.partyName);
    console.log('ID:', candidate._id);

    process.exit(0);
  } catch (error) {
    console.error('Error creating candidate:', error);
    process.exit(1);
  }
};

createCandidate();

