import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});


await db.query(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    contact VARCHAR(15) NOT NULL
  );
`);


app.post("/register", async (req, res) => {
    const { name, email, password, contact } = req.body;

    try {
        const [exists] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if (exists.length > 0) {
            return res.status(400).json({ message: "Email already registered!" });
        }


        const hashed = await bcrypt.hash(password, 10);


        await db.query(
            "INSERT INTO users (name, email, password, contact) VALUES (?, ?, ?, ?)",
            [name, email, hashed, contact]
        );

        res.json({ message: "✅ User registered successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "❌ Error saving user" });
    }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
