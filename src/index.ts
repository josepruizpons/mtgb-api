import express from "express";
import Deck from "./models/deck";
import { db } from "./db";

const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());

db
  .authenticate()
  .then(() => console.log("✅ Conectado a MySQL"))
  .catch((err) => console.error("❌ Error de conexión:", err));

// Sincronizar modelos
db.sync({ alter: true }).then(() => {
  console.log("📦 Tablas sincronizadas");
});
// Rutas
app.get('/healtcheck', (_, res) => { res.json({ success: true }) })
app.get('/decks', async (_, res) => {

  const decks = await Deck.findAll()
  return res.json(decks)
})

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
