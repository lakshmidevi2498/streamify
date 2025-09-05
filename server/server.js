const express = require("express");
const axios = require("axios");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

const LIVEPEER_API_KEY = 'e18c4e26-b555-410d-b9b5-50aee9b23af2';
const BASE_URL = "https://livepeer.studio/api";

// Create a new stream
app.post("/create-stream", async (req, res) => {
  try {
    const { streamName } = req.body;

    if (!streamName) {
      return res.status(400).json({ error: "Stream name is required" });
    }

    const response = await axios.post(
      `${BASE_URL}/stream`,
      {
        name: streamName,
        profiles: [
          { name: "720p", bitrate: 2000000, fps: 30, width: 1280, height: 720 }
        ]
      },
      { headers: { Authorization: `Bearer ${LIVEPEER_API_KEY}` } }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Error creating stream:", error.response?.data || error.message);
    res.status(500).json({ error: "Stream creation failed" });
  }
});

// Get all active streams
app.get("/streams", async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/stream`, {
      headers: { Authorization: `Bearer ${LIVEPEER_API_KEY}` },
    });

    // Filter only active streams
    const activeStreams = response.data.filter(stream => stream.isActive);
    res.json(activeStreams);
  } catch (error) {
    console.error("Error fetching streams:", error.response?.data || error.message);
    res.status(500).json({ error: "Could not fetch streams" });
  }
});

const PORT = 5000 ;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
