import express from "express";
import { db } from "../db.js";

const router = express.Router();

//  POST - Add product
router.post("/", async (req, res) => {
  try {
    const {
      productName,
      uid,
      batch,
      manufacturedDate,
      expiryDate,
      toxicityClassification,
      customerCare,
      antidoteStatement,
      registrationNumber,
      marketedBy,
      manufacturerName,
      productLabelLeaflets,
    } = req.body;

    if (!uid || !productName) {
      return res.status(400).json({ message: "uid and productName required" });
    }

    const sql = `
      INSERT INTO products (
        product_name, uid, batch, manufactured_date, expiry_date,
        toxicity_classification, customer_care, antidote_statement,
        registration_number, marketed_by, manufacturer_name, product_label_leaflets
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      productName, uid, batch, manufacturedDate, expiryDate,
      toxicityClassification, customerCare, antidoteStatement,
      registrationNumber, marketedBy, manufacturerName, productLabelLeaflets,
    ];

    const [result] = await db.execute(sql, values);

    res.status(201).json({ message: "Product added", insertId: result.insertId });
  } catch (err) {
    console.error("POST /api/products error:", err);
    res.status(500).json({ error: err.message });
  }
});


//  GET product by UID
router.get("/:uid", async (req, res) => {
  try {
    const { uid } = req.params;

    const [rows] = await db.execute("SELECT * FROM products WHERE uid = ?", [uid]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("GET /api/products/:uid error:", err);
    res.status(500).json({ error: err.message });
  }
});


export default router;
