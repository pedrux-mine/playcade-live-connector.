import express from "express";
import {
  TikTokLiveConnection,
  WebcastEvent,
  ControlEvent
} from "tiktok-live-connector";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 10000;
const USERNAME = process.env.TIKTOK_USERNAME;

app.get("/", (req, res) => {
  res.json({
    name: "PLAYCADE LIVE CONNECTOR",
    status: "online"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`PLAYCADE Connector online na porta ${PORT}`);
});

if (USERNAME) {
  const connection = new TikTokLiveConnection(USERNAME);

  connection.on(ControlEvent.ERROR, (error) => {
    console.error("Erro TikTok:", error);
  });

  connection.on(WebcastEvent.CHAT, (event) => {
    console.log("COMENTÁRIO:", event.content);
  });

  connection.on(WebcastEvent.GIFT, (event) => {
    console.log("PRESENTE:", event.giftId);
  });

  connection.connect()
    .then(() => console.log("Conectado à LIVE!"))
    .catch((error) => console.error("Falha na conexão:", error));
} else {
  console.log("Configure TIKTOK_USERNAME nas variáveis.");
}
