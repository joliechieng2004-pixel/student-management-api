# Student Management API

A RESTful API built with Node.js and Express.js to perform basic CRUD (Create, Read, Update, Delete) operations for student records.

This project was developed as a hands-on learning project to practise backend development, REST API design, HTTP methods, and request-response handling.

## Features

- Create a new student
- Retrieve all students
- Retrieve a student by ID
- Update a student's name
- Delete a student
- Automatically generate unique student IDs
- Handle requests for students that do not exist

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/joliechieng2004-pixel/student-management-api.git
   ```

2. Navigate to the project folder:

   ```bash
   cd student-management-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Running the Project

Start the server:

```bash
node index.js
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create a new student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| PUT | `/students/:id` | Update a student's name |
| DELETE | `/students/:id` | Delete a student |

## Example Requests

### 1. Create a Student

**POST** `/students`

Request Body:

```json
{
    "name": "Alice"
}
```

### 2. Retrieve All Students

**GET** `/students`

### 3. Retrieve a Student by ID

**GET** `/students/1`

### 4. Update a Student

**PUT** `/students/1`

Request Body:

```json
{
    "name": "Alice Tan"
}
```

### 5. Delete a Student

**DELETE** `/students/1`

## Data Storage

Student records are currently stored in an in-memory JavaScript array.

Data is temporary and will reset whenever the server restarts. Database integration will be introduced in a future development stage.

## Future Improvements

- Integrate PostgreSQL for persistent data storage
- Implement input validation
- Improve error handling
- Organise the application using MVC architecture
- Add authentication and authorisation