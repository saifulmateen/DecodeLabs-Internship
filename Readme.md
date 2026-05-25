# Basic REST API using Express.js

A simple and beginner-friendly REST API built using Express.js.  
This project demonstrates the implementation of basic HTTP methods (`GET` and `POST`) along with request handling and validation in Node.js.

The project was developed as part of an internship task to understand backend development fundamentals and REST API architecture.

---

# Project Overview

This API includes:

- Express.js server setup
- Middleware integration using `express.json()`
- GET route for fetching user data
- POST route for sending user data
- Basic validation for request body
- JSON response handling

---

# Technologies Used

| Technology | Purpose |
|------------|----------|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| JavaScript (ES6) | Programming Language |

---

# Project Structure

```bash
project-folder/
│
├── server.js
├── package.json
└── README.md
```

---

# Installation & Setup

## 1. Clone the Repository

```bash
git clone <repository-link>
```

---

## 2. Navigate to the Project Directory

```bash
cd project-folder
```

---

## 3. Install Dependencies

```bash
npm install
```

---

# Run the Server

Start the server using:

```bash
node server.js
```

If the server runs successfully, you will see:

```bash
Server is running on port 3000
```

---

# API Endpoints

## GET `/users`

Returns sample user information.

### Request

```http
GET /users
```

### Response

```json
{
  "name": "Saif ul Mateen",
  "age": 24,
  "domain": "Backend Development"
}
```

---

## POST `/users`

Accepts user data through the request body.

### Request

```http
POST /users
Content-Type: application/json
```

### Sample Request Body

```json
{
  "name": "John Doe",
  "age": 25,
  "domain": "Web Development"
}
```

### Success Response

```bash
Data recieved.
```

### Validation Error

If any field is missing:

```bash
All fields are required.
```

---

# API Testing

You can test the API using the following tools:

- Postman
- Thunder Client
- Insomnia
- cURL

---

# Concepts Learned

Through this project, the following concepts were practiced:

- Setting up an Express.js server
- Middleware usage
- Handling HTTP requests and responses
- Creating REST API endpoints
- Working with JSON data
- Basic backend validation
- Understanding API architecture

---

# Server Code

```javascript
import express from 'express'

const app = express()

app.use(express.json())

app.get("/users", (req, res) => {
    res.json({
        name: 'Saif ul Mateen',
        age: 24,
        domain: 'Backend Development'
    })
})

app.post("/users", (req, res) => {
    const { name, age, domain } = req.body;

    if (!name || !age || !domain) {
        return res.status(400).send("All fields are required.");
    }

    res.status(201).send("Data recieved.");
})

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
```

---

# Author

Saif ul Mateen  
Backend Development Intern

---

# License

This project is developed for educational and internship purposes only.