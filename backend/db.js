
import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "vivek8525",
  password: process.env.DB_PASSWORD || "Vivek@8525",
  database: process.env.DB_NAME || "productdb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
console.log(" MySQL connected successfully!");
export const db = pool.promise();

