# Expense Tracker Backend

A backend application built using Node.js, Express.js, and MongoDB that allows users to manage their personal expenses securely through REST APIs.

## Features

- User Registration and Login
- Password Hashing using bcrypt
- JWT-based Authentication
- Protected API Routes
- Create, Read, Update, and Delete Expenses
- User-specific Expense Management
- Input Validation and Error Handling
- MongoDB Database Integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Postman

## Project Structure

```text
Expense-Tracker/
├── Controllers/
├── middleware/
├── model/
├── routes/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd Backend-Practice-Project
```

3. Install dependencies:

```bash
npm install
```

4. Configure your MongoDB connection and JWT secret securely.

5. Start the server:

```bash
node server.js
```

## Authentication

The application uses JWT authentication to protect expense-related routes.

- Users can register and log in.
- Passwords are hashed using bcrypt.
- JWT tokens are used to authenticate protected requests.
- Users can access and manage only their own expenses.

## API Operations

| Method | Operation |
|---|---|
| POST | User Registration |
| POST | User Login |
| GET | Get Expenses |
| POST | Create Expense |
| PUT | Update Expense |
| DELETE | Delete Expense |

## Testing

APIs were tested using Postman, including authentication, expense CRUD operations, and user-specific access control.

## Learning Outcomes

- Understanding REST API development
- Implementing authentication and authorization
- Working with MongoDB and Mongoose
- Structuring a backend project using routes, controllers, and middleware
- Implementing secure user-specific data access

## Author

Developed as a backend development practice project.
