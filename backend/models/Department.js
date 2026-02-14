const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    shortCode: {
      type: String,
      required: true,
      uppercase: true,
    },
    description: String,
    image: String,
    faculties: Number,
    students: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);
