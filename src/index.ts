import express from "express";
import cors from 'cors'
import { db } from "./db";
import decks_router from "./routes/deck.routes";

const app = express();
const PORT = 4000;

// Middleware para JSON
app.use(express.json());

app.use(cors()); // TODO:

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
app.use('/decks', decks_router)

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
