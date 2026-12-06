# N5 – REST-style Students API

**Name:** Jenelle M. Sabal  
**Section:** IV-BSIT C  
**Course:** ELEC 3 – Node.js Programming

## Description

This activity demonstrates how to create a REST-style API using Node.js and Express. The application manages student records using HTTP methods and JSON responses.

The student records are stored in an array in the program. No database is required.

## Features

- Display all students
- Search for a student by ID
- Add a new student
- Update an existing student
- Delete a student
- Return JSON responses with appropriate HTTP status codes

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## How to Run

1. Open the terminal inside the `n5-api` folder.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node index.js
```

4. Open the API in your browser:

```text
http://localhost:8000/api/students
```

## Sample Student Data

- Juan Dela Cruz – BSIT
- Maria Santos – BSCS
- Pedro Reyes – BSIT

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- HTTP Methods
- Thunder Client

## Author

**Jenelle M. Sabal**  
IV-BSIT C
