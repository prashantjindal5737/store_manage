const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "Root",
  database: "store_rating",
});

async function seedDatabase() {
  try {
    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    await db.promise().query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Admin User", "admin@example.com", adminPassword, "123 Admin St", "ADMIN"]
    );

    // Create store owner
    const ownerPassword = await bcrypt.hash("owner123", 10);
    const ownerResult = await db.promise().query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["John Owner", "owner@example.com", ownerPassword, "456 Store Ave", "STORE_OWNER"]
    );
    const ownerId = ownerResult[0].insertId || 2; // Use 2 if duplicate

    // Create regular users
    const user1Password = await bcrypt.hash("user123", 10);
    await db.promise().query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Alice Johnson", "alice@example.com", user1Password, "789 User Rd", "USER"]
    );

    const user2Password = await bcrypt.hash("user123", 10);
    await db.promise().query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Bob Smith", "bob@example.com", user2Password, "321 Customer Ln", "USER"]
    );

    // Create stores
    await db.promise().query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Pizza Palace", "pizza@example.com", "123 Main St", ownerId]
    );

    await db.promise().query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Burger Barn", "burger@example.com", "456 Oak Ave", ownerId]
    );

    await db.promise().query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id",
      ["Coffee Corner", "coffee@example.com", "789 Pine St", ownerId]
    );

    // Create some ratings
    await db.promise().query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (3, 1, 5) ON DUPLICATE KEY UPDATE rating=rating"
    );
    await db.promise().query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (3, 2, 4) ON DUPLICATE KEY UPDATE rating=rating"
    );
    await db.promise().query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (4, 1, 3) ON DUPLICATE KEY UPDATE rating=rating"
    );
    await db.promise().query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (4, 3, 5) ON DUPLICATE KEY UPDATE rating=rating"
    );

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
  console.log("Connected to database");
  seedDatabase();
});