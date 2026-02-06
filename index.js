const express = require("express");
const { add } = require("./utils/calc");

const app = express();
app.use(express.json());

// REST API endpoint
app.get("/api/add", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const result = add(a, b);
  res.status(200).json({ result });
});

module.exports = app;