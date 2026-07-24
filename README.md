# Quora-like Backend API Server

> Express.js & PostgreSQL RESTful API for a Q&A Platform (TechUp Backend Skill Checkpoint)

A robust backend RESTful API server for a Q&A platform (similar to Quora or Stack Overflow). Built with Node.js, Express.js, and PostgreSQL, this project demonstrates clean architecture, Express Router grouping, error handling, parameter validation, and protection against SQL Injection.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack & Prerequisites](#-tech-stack--prerequisites)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Database Configuration](#database-configuration)
  - [Running the Server](#running-the-server)
- [API Documentation & Usage](#-api-documentation--usage)
  - [Questions Endpoints](#questions-endpoints)
  - [Answers Endpoints](#answers-endpoints)
- [Roadmap & Future Enhancements](#-roadmap--future-enhancements)
- [License & Acknowledgments](#-license--acknowledgments)

---

## ✨ Features

- 📝 **Question Management**: Create, read all, read by ID, update title/description/category, and delete question posts.
- 🔍 **Search & Filtering**: Search questions dynamically by `title` (case-insensitive substring match) or `category`.
- 💬 **Answer Management**: Create, read all, and delete answers linked to specific questions via relational foreign keys.
- 🛡️ **Security & Validation**: Parameterized SQL queries preventing SQL Injection attacks, plus robust `try...catch` error handling with proper HTTP status codes (`200`, `201`, `400`, `404`, `500`).
- 🔀 **Modular Architecture**: Clean route separation using Express Router (`routes/questions.mjs`).

---

## 💻 Tech Stack & Prerequisites

| Technology | Purpose |
| :--- | :--- |
| **Node.js** (v18+) | JavaScript Runtime Environment (ES Modules `.mjs`) |
| **Express.js** (v4.x) | Web Application Framework |
| **PostgreSQL** | Relational Database Management System |
| **`pg` (node-postgres)** | PostgreSQL client for Node.js using Connection Pool |
| **Nodemon** | Development utility for auto-reloading server on changes |

---

## 📂 Project Structure

```text
backend-skill-checkpoint-express-server/
├── app.mjs                 # Main Express application entry point
├── utils/
│   └── db.mjs              # PostgreSQL Connection Pool configuration
├── routes/
│   └── questions.mjs       # Express Router handling Question & Answer Endpoints
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [PostgreSQL](https://www.postgresql.org/) (v14.x or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Database Configuration

1. Make sure your PostgreSQL server is running on port `5432`.
2. Create a database named `app_db`:
   ```sql
   CREATE DATABASE app_db;
   ```
3. Update connection credentials in `utils/db.mjs` if necessary:
   ```javascript
   const connectionPool = new Pool({
     connectionString: "postgresql://postgres:postgres@localhost:5432/app_db",
   });
   ```

### Running the Server

Start the development server with Nodemon:
```bash
npm run dev
```
The server will start listening at `http://localhost:4000`.

---

## 📖 API Documentation & Usage

### Questions Endpoints (`/questions`)

#### 1. Create a Question
- **HTTP Method:** `POST`
- **URL:** `/questions`
- **Request Body (JSON):**
  ```json
  {
    "title": "What is Express Router?",
    "description": "How does Express Router help modularize applications?",
    "category": "Backend"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "message": "Question created successfully."
  }
  ```

#### 2. Get All Questions
- **HTTP Method:** `GET`
- **URL:** `/questions`
- **Response (`200 OK`):**
  ```json
  {
    "data": [
      {
        "id": 1,
        "title": "What is Express Router?",
        "description": "How does Express Router help modularize applications?",
        "category": "Backend"
      }
    ]
  }
  ```

#### 3. Search Questions
- **HTTP Method:** `GET`
- **URL:** `/questions/search?title=Express&category=Backend`
- **Response (`200 OK`):**
  ```json
  {
    "data": [...]
  }
  ```

#### 4. Get Question by ID
- **HTTP Method:** `GET`
- **URL:** `/questions/:questionId`
- **Response (`200 OK`):**
  ```json
  {
    "data": {
      "id": 1,
      "title": "What is Express Router?",
      "description": "How does Express Router help modularize applications?",
      "category": "Backend"
    }
  }
  ```

#### 5. Update a Question
- **HTTP Method:** `PUT`
- **URL:** `/questions/:questionId`
- **Request Body (JSON):**
  ```json
  {
    "title": "Updated Title",
    "description": "Updated Description",
    "category": "Technology"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "message": "Question updated successfully."
  }
  ```

#### 6. Delete a Question
- **HTTP Method:** `DELETE`
- **URL:** `/questions/:questionId`
- **Response (`200 OK`):**
  ```json
  {
    "message": "Question post has been deleted successfully."
  }
  ```

---

### Answers Endpoints (`/questions/:questionId/answers`)

#### 1. Create an Answer
- **HTTP Method:** `POST`
- **URL:** `/questions/:questionId/answers`
- **Request Body (JSON):**
  ```json
  {
    "content": "Express Router allows you to create modular, mountable route handlers."
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "message": "Answer created successfully."
  }
  ```

#### 2. Get All Answers for a Question
- **HTTP Method:** `GET`
- **URL:** `/questions/:questionId/answers`
- **Response (`200 OK`):**
  ```json
  {
    "data": [
      {
        "id": 1,
        "content": "Express Router allows you to create modular, mountable route handlers."
      }
    ]
  }
  ```

#### 3. Delete All Answers for a Question
- **HTTP Method:** `DELETE`
- **URL:** `/questions/:questionId/answers`
- **Response (`200 OK`):**
  ```json
  {
    "message": "All answers for the question have been deleted successfully."
  }
  ```

---

## 🗺️ Roadmap & Future Enhancements (Optional Features)

The following optional features are planned for future development:
- [ ] 📌 **Voting System for Questions**: Allow users to upvote or downvote questions (`POST /questions/:questionId/vote`).
- [ ] 💬 **Voting System for Answers**: Allow users to upvote or downvote answers (`POST /answers/:answerId/vote`).
- [ ] 📄 **Swagger API Documentation**: Integrate `swagger-ui-express` for interactive OpenAPI documentation.
- [ ] 🔒 **User Authentication & Authorization**: Add JWT-based user login and authorization middleware.

---

## 📜 License & Acknowledgments

This project is developed as part of the **TechUp Backend Skill Checkpoint**.
Created for educational purposes and skill evaluation in Express.js & PostgreSQL server development.
