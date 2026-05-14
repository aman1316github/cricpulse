require('dotenv').config();
const express = require('express');
const connect_DB = require('./database/db');
const matchSchema = require('./Models/match.model');
const axios = require('axios');
const cors = require('cors');
// const { connect } = require('mongoose');
const app = express();
const API_KEY = process.env.API_KEY;
const PORT = process.env.PORT || 5000;

connect_DB();
app.use(cors({origin:'http://localhost:5173'}));
app.get('/score', async (req, res) => {
  try {
    const response = await axios.get(`https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`);
    const matches = response.data.data;

    for (const match of matches) {
      const matchData = {
        matchId: match.id,
        name: match.name,
        matchType: match.matchType,
        status: match.status,
        venue: match.venue,
        date: match.date,
        dateTimeGMT: match.dateTimeGMT,
        teams: match.teams,
        score: match.score,
        teamInfo: match.teamInfo,
      };

      await matchSchema.findOneAndUpdate(
        { matchId: match.id },
        matchData,
        { upsert: true, new: true }
      );
    }

    res.status(200).json({ message: 'Matches updated in DB.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching or saving matches.' });
  }
});
app.get("/live-matches", async (req, res) => {
  try {
    const matches = await matchSchema.find().sort({ dateTimeGMT: -1 }); // latest first
    res.json({ matches });
  } catch (err) {
    res.status(500).json({ message: "Error fetching from DB" });
  }
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
})