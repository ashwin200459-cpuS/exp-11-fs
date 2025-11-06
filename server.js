const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory card collection
let cards = [];
let nextId = 1;

// --- ROUTES ---

// GET /cards - List all cards
app.get("/cards", (req, res) => {
  res.json({
    success: true,
    total: cards.length,
    cards,
  });
});

// POST /cards - Add a new card
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({
      success: false,
      message: "Both 'suit' and 'value' fields are required.",
    });
  }

  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);

  res.status(201).json({
    success: true,
    message: "Card added successfully.",
    card: newCard,
  });
});

// GET /cards/:id - Retrieve card by ID
app.get("/cards/:id", (req, res) => {
  const card = cards.find((c) => c.id === parseInt(req.params.id));
  if (!card) {
    return res.status(404).json({
      success: false,
      message: "Card not found.",
    });
  }
  res.json({
    success: true,
    card,
  });
});

// DELETE /cards/:id - Delete card by ID
app.delete("/cards/:id", (req, res) => {
  const index = cards.findIndex((c) => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Card not found.",
    });
  }

  const deletedCard = cards.splice(index, 1)[0];
  res.json({
    success: true,
    message: "Card deleted successfully.",
    card: deletedCard,
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.send("Welcome to the Playing Card Collection API!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
