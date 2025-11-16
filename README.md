# Idea Drop Backend

A robust backend API service for the Idea Drop application, designed to manage and facilitate idea submission, storage, and retrieval. Also includes an efficient user authentication system.

## Purpose

Idea Drop Backend serves as the core server-side component of the Idea Drop platform, providing RESTful API endpoints for users to submit, browse, and manage innovative ideas. This service handles data persistence, business logic, and ensures secure communication between the client application and the database. Also allows user to register and login in the application.

## Technology Stack

- **Runtime Environment**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB / PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator / Joi
- **API Documentation**: Swagger / OpenAPI
- **Testing**: Jest / Mocha
- **Version Control**: Git

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14.x or higher)
- npm or yarn
- MongoDB / PostgreSQL (depending on configuration)
- Git

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd idea-drop-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=5000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 4. Database Setup

Run database migrations (if applicable):

```bash
npm run migrate
```

### 5. Start the Server

**Development Mode:**

```bash
npm run dev
```

**Production Mode:**

```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured port).

## API Documentation

Once the server is running, access the API documentation at:

```
http://localhost:5000/api-docs
```

## Testing

Run the test suite:

```bash
npm test
```

## Project Structure

```
idea-drop-backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── utils/
├── tests/
├── .env
├── package.json
└── README.md
```

## Contributing

Contributions are welcome. Please follow the standard fork-and-pull request workflow.

## License

This project is licensed under the MIT License.
