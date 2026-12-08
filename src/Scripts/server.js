
import "dotenv/config";
import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();

const allowedOrigins = [
  "http://127.0.0.1:5501",
  "http://localhost:5501",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origem não permitida pelo CORS."));
    },
  })
);

app.use(express.json());

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

const redirectUri =
  process.env.SPOTIFY_REDIRECT_URI || "http://127.0.0.1:5501/";

app.post("/auth/callback", async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Código de autorização ausente." });
  }

  if (!clientId || !clientSecret) {
    return res.status(500).json({ error: "Credenciais do Spotify não configuradas." });
  }

  try {
    const response = await axios.post(
      "https://accounts.spotify.com/api/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Erro Spotify:", err.response?.data || err.message);

    res.status(400).json({
      error: "Erro ao trocar código por token.",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
