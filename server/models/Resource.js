const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  subject: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  file: {
    type: String,
    required: true
  },

  downloads: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model(
  'Resource',
  ResourceSchema
);