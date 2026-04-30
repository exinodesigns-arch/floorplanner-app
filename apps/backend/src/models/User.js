const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
    flowCredits: { type: Number, default: 500 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
