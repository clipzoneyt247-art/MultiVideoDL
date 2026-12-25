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

    if (!["http:", "https:"].includes(videoUrl.protocol)) {
      throw new Error("Invalid URL");
    }

    const host = videoUrl.hostname.toLowerCase();
    let platform = "Unknown website";

    if (host === "instagram.com" || host.endsWith(".instagram.com")) {
      platform = "Instagram";
    } else if (host === "pinterest.com" || host.endsWith(".pinterest.com") || host === "pin.it") {
      platform = "Pinterest";
    } else if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtu.be") {
      platform = "YouTube";
    } else if (host === "facebook.com" || host.endsWith(".facebook.com") || host === "fb.watch") {
      platform = "Facebook";
    } else if (host === "snapchat.com" || host.endsWith(".snapchat.com")) {
      platform = "Snapchat";
    }

    const isDirectVideo = videoUrl.pathname.toLowerCase().endsWith(".mp4");

    res.json({
      success: true,
      platform,
      directMP4: isDirectVideo,
      message: isDirectVideo
        ? "Direct MP4 link detected."
        : platform === "Unknown website"
          ? "Website link detected, but platform is not supported."
          : platform + " link detected. Video preview and download integration is not available yet."
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid URL."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
