import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("expirex.db");

export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      barcode TEXT,
      expiry_date TEXT NOT NULL,
      quantity INTEGER
    );
  `);
};

export default db;
