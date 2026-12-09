
const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "yatraride.db");
const db = new Database(dbPath);

// Check the current bookings table structure
const columns = db.prepare("PRAGMA table_info(bookings)").all();
const columnNames = columns.map(column => column.name);

// Create the new table if it does not exist
if (columns.length === 0) {
  db.exec(`
    CREATE TABLE bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      destination TEXT NOT NULL,
      pickup_location TEXT NOT NULL,
      travel_date TEXT NOT NULL,
      duration_days INTEGER NOT NULL,
      total_amount REAL NOT NULL,
      booking_status TEXT DEFAULT 'Pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

// Migrate the old table if it has the previous structure
else if (columnNames.includes("email") || columnNames.includes("travelers")) {
  const migrate = db.transaction(() => {
    db.exec("ALTER TABLE bookings RENAME TO bookings_old;");

    db.exec(`
      CREATE TABLE bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        destination TEXT NOT NULL,
        pickup_location TEXT NOT NULL,
        travel_date TEXT NOT NULL,
        duration_days INTEGER NOT NULL,
        total_amount REAL NOT NULL,
        booking_status TEXT DEFAULT 'Pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    db.exec(`
      INSERT INTO bookings (
        id, customer_name, phone, destination,
        pickup_location, travel_date, duration_days,
        total_amount, booking_status, created_at
      )
      SELECT
        id,
        customer_name,
        COALESCE(phone, ''),
        destination,
        'Not specified',
        travel_date,
        1,
        0,
        booking_status,
        created_at
      FROM bookings_old;
    `);

    db.exec("DROP TABLE bookings_old;");
  });

  migrate();
}

console.log("YatraRide Nepal database connected!");
module.exports = db;
