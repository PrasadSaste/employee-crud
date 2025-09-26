const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// SQLite DB
const db = new sqlite3.Database('./databases/employees.db', (err) => {
  if (err) console.error(err.message);
  else console.log('Connected to SQLite database.');
});

// Create employees table if not exists
db.run(`CREATE TABLE IF NOT EXISTS employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  position TEXT NOT NULL
)`);

// Routes

// List all employees
app.get('/employees', (req, res) => {
  db.all('SELECT * FROM employees', [], (err, rows) => {
    if (err) throw err;
    res.render('employees', { employees: rows });
  });
});

// Add employee form
app.get('/employees/add', (req, res) => {
  res.render('add');
});

// Add employee
app.post('/employees/add', (req, res) => {
  const { name, email, position } = req.body;
  const sql = 'INSERT INTO employees (name, email, position) VALUES (?, ?, ?)';
  db.run(sql, [name, email, position], function(err) {
    if (err) {
      return res.send('Error: ' + err.message);
    }
    res.redirect('/employees');
  });
});

// Edit employee form
app.get('/employees/edit/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM employees WHERE id = ?', [id], (err, row) => {
    if (err) throw err;
    res.render('edit', { employee: row });
  });
});

// Update employee
app.post('/employees/edit/:id', (req, res) => {
  const { name, email, position } = req.body;
  const id = req.params.id;
  const sql = 'UPDATE employees SET name=?, email=?, position=? WHERE id=?';
  db.run(sql, [name, email, position, id], function(err) {
    if (err) throw err;
    res.redirect('/employees');
  });
});

// Delete employee
app.post('/employees/delete/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM employees WHERE id=?', [id], function(err) {
    if (err) throw err;
    res.redirect('/employees');
  });
});

// Home redirect
app.get('/', (req, res) => {
  res.redirect('/employees');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
