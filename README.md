# Task Management System – Week 8

## Project Overview

This project is a full-stack Task Management System developed using React, Node.js, Express.js and MongoDB. It extends the Week 7 REST API by introducing a frontend interface, JWT authentication, protected routes and complete CRUD functionality.

## Technologies Used

- React and Vite
- Node.js and Express.js
- MongoDB and Mongoose
- Axios
- React Router
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

- frontend/ – React frontend interface
- backend/ – REST API, authentication and database implementation

## Backend Setup

1. Open the backend folder in a terminal.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Configure the following environment variables:

   - PORT=5001
   - MONGO_URI=mongodb://localhost:27017/taskDB
   - JWT_SECRET=your_secure_random_secret

5. Generate a secure random JWT secret using `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` and replace the placeholder in `.env`.
6. Ensure MongoDB is running.
7. Run `node server.js`.

Backend URL: http://localhost:5001

## Database Configuration

MongoDB is used to store registered users and task records. MongoDB Compass can be connected using mongodb://localhost:27017.

Database name: taskDB

Collections:

- users – Stores user accounts and hashed passwords.
- tasks – Stores task titles, descriptions, due dates and completion statuses.

The collections are created when records are successfully inserted.

## Frontend Setup

1. Open the frontend folder in a separate terminal.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Configure VITE_API_URL=http://localhost:5001/api.
5. Run `npm run dev`.

Frontend URL: http://localhost:5173

## Application Features

- User registration and login
- JWT-based authentication
- Protected dashboard routes
- Create, retrieve, update and delete tasks
- Mark tasks as completed or incomplete
- Filter completed and incomplete tasks
- Data validation
- Loading skeletons
- Success and error notifications
- Responsive frontend interface

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/tasks | Retrieve tasks |
| POST | /api/tasks | Create a task |
| GET | /api/tasks/:id | Retrieve an individual task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Authentication and Security

Passwords are hashed using bcryptjs. JWT tokens are stored in React memory and attached to authenticated API requests through the Authorization Bearer header. Unauthenticated users are redirected to the login page, and protected backend endpoints require a valid token.

Refreshing the browser requires the user to sign in again. Sensitive environment variables must not be uploaded to GitHub.

## Production Build

Run `npm run build` inside the frontend folder to generate the production build.

## Testing

The application was tested using the React interface, Postman and MongoDB Compass. Testing covered authentication, CRUD operations, task filtering, database verification, route protection and error handling.

## Assessment

Week 8 Web Development Assessment – Full-Stack Integration.