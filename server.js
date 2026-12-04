const express = require('express');
const cors = require('cors');
const yts = require('yt-search');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Music Backend is Running OK');
});

app.get('/search', async (req, res) => {
  const q = req.query.q || 'neon';
  try {
    const r = await yts(q + ' official audio');
    const results = r.videos.slice(0, 20).map(v => ({
      videoId: v.videoId,
      title: v.title,
      artist: v.author.name,
      thumbnail: v.thumbnail,
      duration: v.timestamp,
      url: v.url
    }));
    res.json({ results });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: 'Failed to search' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on port ' + PORT));
