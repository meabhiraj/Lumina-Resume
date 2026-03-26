const mysql = require("mysql2");

// Create connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Abhiraj@2004",          // your MySQL password
  database: "login_system"
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.log("Connection Failed:", err);
  } else {
    console.log("Connected to MySQL!");
  }
});

module.exports = db;