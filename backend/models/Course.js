const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      enum: ['pre-school', 'primary', 'secondary', 'high-school', 'college'],
      required: true,
    },
    description: String,
    duration: String,
    icon: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
