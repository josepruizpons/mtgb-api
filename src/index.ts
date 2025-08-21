import express from "express";

const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());

// Rutas
app.get('/healtcheck', (_, res) => { res.json({ success: true }) })

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
