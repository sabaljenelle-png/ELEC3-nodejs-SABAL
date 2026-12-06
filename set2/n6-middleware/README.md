# N6 – Middleware and API Testing

**Name:** Jenelle M. Sabal  
**Section:** IV-BSIT C  
**Course:** ELEC 3 – Node.js Programming

## Description

This activity extends the N5 Students REST API by adding custom middleware using Node.js and Express.js.

The application uses two middleware functions: a Logger Middleware that records the HTTP method, URL, and date/time of every incoming request, and a JSON Middleware that sets the Content-Type header to `application/json` for API responses.

## Features

- Custom Logger Middleware
- JSON Middleware
- GET all students
- GET one student by ID
- POST a new student
- PUT to update a student
- DELETE a student
- JSON responses with appropriate HTTP status codes

## Middleware

| Middleware | Description |
|---|---|
| Logger Middleware | Logs the HTTP method, URL, and date/time of every request in the terminal. |
| JSON Middleware | Sets the Content-Type header to `application/json` for API responses. |

Both middleware functions call `next()` to continue request processing.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## How to Run

1. Open the terminal inside the `n6-middleware` folder.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node index.js
```

4. Test the API endpoints using Thunder Client.

**Base URL:**

```text
http://localhost:8000
```

## Screenshots

N6 API testing screenshots are saved in the `screenshots/` folder.

- `all_students.png` – GET all students
- `student_by_id.png` – GET student by ID
- `get_post_student.png` – GET/POST student test
- `put-student.png` – PUT student
- `delete-student.png` – DELETE student

## N6 Answers

The explanation of middleware and the request-response cycle is saved in `N6_answers.docx`.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- HTTP Methods
- Middleware
- Thunder Client

## Author

**Jenelle M. Sabal**  
IV-BSIT C