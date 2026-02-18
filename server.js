const express = require("express");
const fetch = require("node-fetch"); // npm install node-fetch@2
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔗 URL de ton Google Apps Script Web App
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwdhhaDBTn49-NdbRnbhD_mluVkKVofXRJ4lg0fme6Vguopf9f2J7LY6EIKl28-BuYFow/exe";

// Servir le formulaire depuis GitHub ou local
app.use("/", express.static(path.join(__dirname, "public"))); 
// Assure-toi de mettre ton HTML + CSS + JS dans le dossier "public"

// Route pour recevoir les données et les envoyer à Google Sheets
app.post("/submit", async (req, res) => {
  try {
    // Envoi des données à Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const result = await response.json();
    res.json({ message: "Formulaire envoyé et enregistré dans Google Sheets ✅", result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'envoi à Google Sheets" });
  }
});

// ⚡ Lancer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur actif sur http://localhost:${PORT}`));
