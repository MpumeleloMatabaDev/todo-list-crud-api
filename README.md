# To-Do List CRUD API

A professional, lightweight REST API built with Node.js and Express that completely manages a task to-do list.

## 🚀 How to Install & Run

Follow these simple steps to run this server locally on your machine:

1. Clone or download this project directory.
2. Open your terminal inside the project folder.
3. Install the required tools and dependencies by running:
   ```bash
   npm install
   ```
4. Start the server with automatic reload tracking by running:
   ```bash
   npm start
   ```
5. Open your web browser and navigate to: `http://localhost:3000/docs`

## 📊 API Endpoints Table

| Method | Endpoint | Description | Expected Status |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | API Root Details | 200 OK |
| **GET** | `/health` | Server Live Monitor Check | 200 OK |
| **GET** | `/tasks` | List all stored tasks | 200 OK |
| **GET** | `/tasks/:id` | Fetch one specific task by ID | 200 OK / 404 |
| **POST** | `/tasks` | Create a fresh task (Requires `title`) | 201 Created / 400 |
| **PUT** | `/tasks/:id` | Modify an existing task status | 200 OK / 404 |
| **DELETE**| `/tasks/:id` | Permanently remove a task | 204 No Content / 404 |

## 🛠️ Interactive Documentation

Once the server is running, you can explore, test, and trace all operations via the interactive Swagger UI panel:

![Swagger Dashboard](swagger-screenshot.png)