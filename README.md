# Employee Data Management (CRUD App)

A simple **Employee Management System** built with **Node.js, Express, EJS, and SQLite**.  
This project demonstrates full **CRUD (Create, Read, Update, Delete)** functionality with a clean UI.

---

## 🚀 Features
- Add new employees (Name, Email, Position).
- View a list of all employees.
- Edit employee details.
- Delete employees.
- Persistent storage with **SQLite**.
- Simple and responsive UI using **HTML + CSS**.

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express
- **Frontend:** EJS (HTML templating), CSS
- **Database:** SQLite

---

## 📂 Project Structure
project/
│-- server.js # Main server file
│-- database.db # SQLite database file
│-- package.json # Dependencies and scripts
│-- views/ # EJS templates (frontend)
│ │-- index.ejs
│ │-- add.ejs
│ │-- edit.ejs
│-- public/ # Static assets (CSS, images)
│ │-- style.css

yaml
Copy code

---

## ⚙️ Installation & Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/PrasadSaste/employee-crud.git
   cd employee-crud
Install dependencies

bash
Copy code
npm install
Run the app

bash
Copy code
npm start
Open in browser:

arduino
Copy code
http://localhost:3000
🧑‍💻 Usage
Home Page → Shows list of employees.

Add Employee → Fill the form and submit.

Edit Employee → Click Edit, modify details, save.

Delete Employee → Click Delete to remove.

🗃️ Database Notes
SQLite is automatically created as database.db.

On first run, the app creates the employees table if it does not exist.

✨ Bonus Features (Optional)
Search/filter employees by name.

Client-side form validation.

Backend unit tests for each API endpoint.

🤝 Contributing
Pull requests are welcome!
For major changes, please open an issue first to discuss what you’d like to change.

