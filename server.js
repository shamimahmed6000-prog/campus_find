"use strict";

require("dotenv").config();

const crypto = require("crypto");
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;

if (!process.env.DB_USER || process.env.DB_PASSWORD === undefined) {
  throw new Error("Set DB_USER and DB_PASSWORD in your .env file before starting the server.");
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "campus_find",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Saves a row, or updates it if it already exists. A bad row is logged and skipped.
async function save(table, row, fixed) {
  const columns = Object.keys(row);
  const updates = columns.filter((c) => !fixed.includes(c)).map((c) => `${c} = VALUES(${c})`);
  try {
    await pool.query(
      `INSERT INTO ${table} (${columns.join(", ")}) VALUES (?) ON DUPLICATE KEY UPDATE ${updates.join(", ")}`,
      [Object.values(row)]
    );
  } catch (error) {
    console.error(`Skipped ${table} row ${row.id}: ${error.message}`);
  }
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${crypto.scryptSync(String(password), salt, 64).toString("hex")}`;
}

app.post("/api/sync", express.json({ limit: "20mb" }), async (request, response) => {
  const { users = [], items = [], claims = [], removedItems = [], removedClaims = [] } = request.body;
  try {
    for (const u of users) {
      await save("users", {
        id: u.id, name: u.name, student_id: u.studentId, email: u.email,
        password_hash: hashPassword(u.password), phone: u.phone || "", role: u.role,
        created_at: new Date(u.createdAt)
      }, ["id", "password_hash", "created_at"]);
    }
    for (const i of items) {
      if (i.ownerId === "sample-owner") continue; // demo items are not saved
      await save("items", {
        id: i.id, owner_id: i.ownerId, type: i.type, category: i.category, title: i.title,
        description: i.description,
        lost_location_ids: i.lostLocationIds ? JSON.stringify(i.lostLocationIds) : null,
        found_location_id: i.foundLocationId || null, kept_at: i.keptAt || null,
        last_seen_time: i.lastSeenTime || null, item_date: i.date, contact: i.contact,
        photo: i.photo || null, icon: i.icon, status: i.status,
        rejection_reason: i.rejectionReason || null, created_at: new Date(i.createdAt)
      }, ["id", "created_at"]);
    }
    for (const c of claims) {
      await save("claims", {
        id: c.id, item_id: c.itemId, claimant_id: c.claimantId, proof: c.proof,
        contact: c.contact, status: c.status, rejection_reason: c.rejectionReason || null,
        created_at: new Date(c.createdAt)
      }, ["id", "created_at"]);
    }
    if (removedClaims.length) await pool.query("DELETE FROM claims WHERE id IN (?)", [removedClaims]);
    if (removedItems.length) await pool.query("DELETE FROM items WHERE id IN (?)", [removedItems]);
    response.json({ status: "ok" });
  } catch (error) {
    console.error("Sync failed:", error.message);
    response.status(500).json({ status: "error" });
  }
});

app.use(express.json({ limit: "2mb" }));

app.get("/api/health", async (_request, response) => {
  try {
    await pool.query("SELECT 1");
    response.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("MySQL health check failed:", error.message);
    response.status(503).json({ status: "error", database: "unavailable" });
  }
});

app.get("/", (_request, response) => {
  response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (_request, response) => {
  response.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (_request, response) => {
  response.sendFile(path.join(__dirname, "script.js"));
});

app.use("/images", express.static(path.join(__dirname, "images"), { index: false }));

app.listen(port, "127.0.0.1", () => {
  console.log(`Campus Find is available at http://localhost:${port}`);
});