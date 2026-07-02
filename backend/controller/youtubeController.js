const axios = require("axios");

const searchVideos = async (req, res) => {
  try {
    const query = req.query.q;

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: query,
          maxResults: 10,
          type: "video",
          key: process.env.YOUTUBE_API_KEY,
        },
      }
    );

    res.json(response.data.items);

  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { searchVideos };