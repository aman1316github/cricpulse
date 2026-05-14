const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  r: Number,
  w: Number,
  o: String,
  inning: String,
}, { _id: false });

const teamInfoSchema = new mongoose.Schema({
  name: String,
  shortname: String,
  img: String,
}, { _id: false });

const matchSchema = new mongoose.Schema({
  matchId: { type: String, unique: true },
  name: String,
  matchType: String,
  status: String,
  venue: String,
  date: String,
  dateTimeGMT: String,
  teams: [String],
  score: [scoreSchema],
  teamInfo: [teamInfoSchema],
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
