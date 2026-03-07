import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AccessToken } from "livekit-server-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const {
  LIVEKIT_URL,
  LIVEKIT_API_KEY,
  LIVEKIT_API_SECRET,
  PORT = 5050
} = process.env;

if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
  console.error("Missing LiveKit environment variables.");
  console.error("Please set LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET in server/.env");
  process.exit(1);
}

function buildGrant(role = "venue", room) {
  if (role === "moderator") {
    return {
      room,
      roomJoin: true,
      canPublish: false,
      canSubscribe: true,
      canPublishData: true
    };
  }

  return {
    room,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true
  };
}

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    service: "linkdn-mvp-token-server"
  });
});

app.post("/token", async (req, res) => {
  try {
    const { room, identity, role = "venue" } = req.body || {};

    if (!room || !identity) {
      return res.status(400).json({
        error: "room and identity are required"
      });
    }

    const token = new AccessToken(
      LIVEKIT_API_KEY,
      LIVEKIT_API_SECRET,
      { identity }
    );

    token.addGrant(buildGrant(role, room));

    const jwt = await token.toJwt();

    res.json({
      url: LIVEKIT_URL,
      token: jwt,
      room,
      identity,
      role
    });
  } catch (error) {
    console.error("Token generation error:", error);
    res.status(500).json({
      error: "Failed to generate token"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Linkd'N token server running on http://localhost:${PORT}`);
});