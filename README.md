# Users App with Validation

A Node.js/Express REST API for managing users with comprehensive input validation.

## Features

- **User CRUD Operations**: Create, Read, Update, and Delete users
- **Input Validation**:
  - Name: 2-50 characters, required
  - Email: Valid format, unique, required
  - Password: Minimum 6 characters with at least one letter and one number, required
  - Age: Optional, 0-150 range
- **Clear Error Messages**: Descriptive validation errors returned in API responses
- **MongoDB Integration**: Persistent storage with Mongoose ODM

## Installation

```bash
npm install
```

## Configuration

Update `.env` file with your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/users_app
NODE_ENV=development
```

## Running the Server

```bash
npm start
```

## API Endpoints

### Get All Users
```
GET /api/users
```

### Create User
```
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "pass123",
  "age": 25
}
```

### Get User by ID
```
GET /api/users/:id
```

### Update User
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Jane Doe"
}
```

### Delete User
```
DELETE /api/users/:id
```

## Validation Rules

- **Name**: Required, 2-50 characters
- **Email**: Required, must be valid email format, must be unique
- **Password**: Required, minimum 6 characters, must contain at least one letter and one number
- **Age**: Optional, must be between 0-150

## Error Responses

Validation errors return 400 status with detailed messages:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Password must be at least 6 characters long"
  ]
}
```
