const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

app.get("/", (req, res) => {
  const pesan = escapeHtml(process.env.PESAN || "Halo dari Render");
  res.send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>Render Test</title>
</head>
<body>
  <h1>${pesan}</h1>
</body>
</html>`);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan di port ${PORT}`);
});
