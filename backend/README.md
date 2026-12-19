
# Task Management REST API

## Project Overview

The Task Management REST API is a backend application designed to manage tasks using RESTful API operations. The application allows users to create, retrieve, update, filter, and delete tasks. MongoDB is used for persistent data storage, while Express.js handles HTTP requests and responses.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- Postman
- MongoDB Compass
- Visual Studio Code

## Prerequisites

Before running the application, ensure that the following software is installed:

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass
- Postman
- Visual Studio Code

## Installation and Setup

### 1. Install Dependencies

Open the project folder in Visual Studio Code and run:

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory of the project and add the following configuration:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/taskDB
```

The `.env.example` file provides a reference for environment configuration.

### 3. Connect to MongoDB

Ensure that the MongoDB server is running.

Open MongoDB Compass and connect using:

```text
mongodb://127.0.0.1:27017/taskDB
```

Database name: `taskDB`

Collection name: `tasks`

MongoDB creates the necessary database and collection when required by the application.

### 4. Start the Application

Run the following command in the terminal:

```bash
node server.js
```

The terminal should display:

```text
MongoDB Connected Successfully
Server running at http://localhost:5001
Task API: http://localhost:5001/api/tasks
```

## API Endpoints

Base URL:

```text
http://localhost:5001/api/tasks
```

| Method | Endpoint | Description | Success Status |
|--------|----------|-------------|----------------|
| POST | /api/tasks | Create a new task | 201 |
| GET | /api/tasks | Retrieve all tasks | 200 |
| GET | /api/tasks/:id | Retrieve an individual task | 200 |
| GET | /api/tasks?completed=true | Retrieve completed tasks | 200 |
| GET | /api/tasks?completed=false | Retrieve incomplete tasks | 200 |
| PATCH | /api/tasks/:id | Update an existing task | 200 |
| DELETE | /api/tasks/:id | Delete a task | 200 |

## Task Data Model

| Field | Data Type | Description |
|-------|-----------|-------------|
| id | ObjectId | Automatically generated unique identifier |
| title | String | Required, trimmed, maximum 100 characters |
| description | String | Optional, defaults to an empty string |
| isCompleted | Boolean | Defaults to false |
| dueDate | Date | Optional, defaults to null |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically updated modification timestamp |

The MongoDB ObjectId is returned as a string named `id` in API responses.

## Sample POST Request

URL:

```text
POST http://localhost:5001/api/tasks
```

Request body:

```json
{
    "title": "Complete Assignment",
    "description": "Develop Task Management REST API",
    "isCompleted": false,
    "dueDate": "2026-12-30"
}
```

Expected response status: `201 Created`.

## API Testing Using Postman

The project includes an exported Postman collection:

`TaskManagementAPI.postman_collection.json`

To test the API:

1. Start MongoDB and the Node.js server.
2. Open Postman.
3. Import the provided collection JSON file.
4. Open the imported collection.
5. Run the requests in their numbered order.
6. Review the HTTP status codes and test results.

The create-task request automatically stores the generated task ID as a collection variable for subsequent requests.

The collection includes 15 requests covering CRUD operations, filtering, validation, and resource-not-found scenarios.

An `api.http` file is also provided as an alternative testing method using the VS Code REST Client extension.

## Error Handling

The application implements centralized error-handling middleware.

| Status Code | Meaning |
|-------------|---------|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Invalid request or validation failure |
| 404 | Task or route not found |
| 500 | Unexpected internal server error |

The global error handler returns structured JSON error responses without exposing raw stack traces.

A temporary test route was used during development to demonstrate the 500 error response and was removed from the final application.

## Database Verification

MongoDB Compass is used to verify database persistence during API testing.

- POST creates a new task document.
- GET retrieves existing documents without modifying them.
- PATCH updates the selected task document.
- DELETE removes the selected document.
- Invalid requests should not create or modify stored documents.

## Project Structure

```text
TaskManagementAPI/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── api.http
├── package.json
├── package-lock.json
├── README.md
├── server.js
└── TaskManagementAPI.postman_collection.json
```

## Security and Configuration

The `.env` file and `node_modules` directory should be excluded from the public GitHub repository using `.gitignore`.

## Conclusion

The Task Management REST API demonstrates server-side development, RESTful routing, database persistence, input validation, and centralized error handling. The application uses MongoDB for task storage and Postman for API testing and verification.
