const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const ranks = [
  { name: "VIP", price: "$5", perks: "Color chat, /hat, 2 homes" },
  { name: "MVP", price: "$12", perks: "VIP perks, /enderchest, 5 homes" },
  { name: "OBSIDIAN", price: "$25", perks: "All perks, custom tag, priority queue" }
];

app.get("/", (req, res) => {
  const cards = ranks
    .map(
      (r) => `
      <div style="border:1px solid #444;border-radius:10px;padding:16px;margin:12px 0;background:#18181b;">
        <h2 style="margin:0 0 6px 0;color:#c084fc;">${r.name} — ${r.price}</h2>
        <p style="margin:0;color:#e4e4e7;">${r.perks}</p>
      </div>`
    )
    .join("");

  res.send(`
    <!doctype html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Obsidian Rankshop</title>
      </head>
      <body style="font-family:sans-serif;background:#09090b;color:#fff;max-width:640px;margin:0 auto;padding:24px;">
        <h1>Obsidian Rankshop</h1>
        <p style="color:#a1a1aa;">Select a rank for your server.</p>
        ${cards}
      </body>
    </html>
  `);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

