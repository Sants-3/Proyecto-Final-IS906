import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const db = await connectDB();

app.get("/subscriptions", async (req, res) => {
  const rows = await db.all("SELECT * FROM subscriptions");
  res.json(rows);
});

app.post("/subscriptions", async (req, res) => {
  const { id, name, price, currency, frequency, billingDate } = req.body;

  const date = billingDate || new Date().toISOString().split("T")[0];

  await db.run(
    `INSERT INTO subscriptions (id, name, price, 
      currency, frequency, billingDate) 
      VALUES (?, ?, ?, ?, ?, ?)`,
    [id, name, price, currency, frequency, req.body.billingDate]
  );
  res.json({ ok: true });
});

app.put("/subscriptions/:id", async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const setClause = Object.keys(updates)
    .map((k) => `${k} = ?`)
    .join(", ");

  const values = Object.values(updates);

  await db.run(
    `UPDATE subscriptions SET ${setClause} WHERE 
    id = ?`,
    [...values, id]
  );
  res.json({ ok: true });
});

app.delete("/subscriptions/:id", async (req, res) => {
  await db.run("DELETE FROM subscriptions WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

app.listen(3001, () =>
  console.log("SQLite API ready on http://localhost:3001")
);
