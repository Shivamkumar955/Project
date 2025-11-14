const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  governmentID: {
    type: String,
    required: [true, 'Government ID is required'],
    unique: true,
    trim: true,
    // Note: In production, consider encrypting at rest or using a deterministic hash
    // for uniqueness checks while maintaining privacy
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  hasVoted: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['voter', 'admin'],
    default: 'voter'
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Note: Government ID is stored as plain text for this demo to enable uniqueness checks
// In production, use encryption at rest or a deterministic hash approach

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to compare governmentID (direct comparison for demo)
// In production, use hashed comparison
userSchema.methods.compareGovernmentID = function(candidateID) {
  return this.governmentID === candidateID;
};

module.exports = mongoose.model('User', userSchema);

