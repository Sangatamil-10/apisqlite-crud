const express = require("express");
const db = require("./database");

const app = express();
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Node + SQLite CRUD API");
});

// app.get("/users", (req, res) => {
//   db.all(
//     "SELECT * FROM users ORDER BY id ASC",
//     (err, rows) => {
//       if (err) {
//         return res.status(500).json({ error: err.message });
//       }
//       res.json(rows);
//     }
//   );
// });


// CREATE user
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  db.run(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, name, email });
    }
  );
});


// READ all users
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});


// READ user by ID
app.get("/users/:id", (req, res) => {
  db.get(
    "SELECT * FROM users WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(row);
    }
  );
});


// UPDATE user
app.put("/users/:id", (req, res) => {
  const { name, email } = req.body;

  db.run(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ updated: this.changes });
    }
  );
});


// DELETE user
app.delete("/users/:id", (req, res) => {
  db.run(
    "DELETE FROM users WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ deleted: this.changes });
    }
  );
});


// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
