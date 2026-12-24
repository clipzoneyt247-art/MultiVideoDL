const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "MultiVideoDL API is running!"
  });
});

app.post("/check", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      message: "Please provide a video URL."
    });
  }

  try {
    const videoUrl = new URL(url);

    if (videoUrl.protocol !== "https:" && videoUrl.protocol !== "http:") {
      throw new Error("Invalid protocol");
    }

    const isDirectVideo = videoUrl.pathname.toLowerCase().endsWith(".mp4");

    res.json({
      message: isDirectVideo
        ? "Direct MP4 link detected."
        : "This is not a direct MP4 link. Platform integration is not available yet."
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid URL."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
