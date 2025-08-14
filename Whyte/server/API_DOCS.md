# Whyte LMS API Documentation

This document provides information about the available API endpoints for the Whyte AI-powered LMS Platform.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Many endpoints require authentication. To authenticate, include a bearer token in the Authorization header:

```
Authorization: Bearer <your_token>
```

You can obtain a token by logging in via the `/api/auth/login` endpoint.

## Endpoints

### Authentication

#### Register a new user

```
POST /api/auth/register
```

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "grade": "10th Grade",
  "preferredLanguage": "english"
}
```

Response:

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "_id": "60f1a5b9e6c7a32d8c9e4b3d",
    "name": "John Doe",
    "email": "john@example.com",
    "grade": "10th Grade",
    "preferredLanguage": "english",
    "role": "user",
    "subscription": {
      "plan": "trial",
      "startDate": "2023-07-15T12:00:00.000Z",
      "endDate": "2023-07-29T12:00:00.000Z",
      "status": "active"
    }
  }
}
```

#### Login

```
POST /api/auth/login
```

Request body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "_id": "60f1a5b9e6c7a32d8c9e4b3d",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Get current user

```
GET /api/auth/me
```

Response:

```json
{
  "success": true,
  "data": {
    "_id": "60f1a5b9e6c7a32d8c9e4b3d",
    "name": "John Doe",
    "email": "john@example.com",
    "grade": "10th Grade",
    "preferredLanguage": "english",
    "role": "user",
    "subscription": {
      "plan": "trial",
      "startDate": "2023-07-15T12:00:00.000Z",
      "endDate": "2023-07-29T12:00:00.000Z",
      "status": "active"
    }
  }
}
```

#### Logout

```
GET /api/auth/logout
```

Response:

```json
{
  "success": true,
  "data": {}
}
```

### Subjects

#### Get all subjects

```
GET /api/subjects
```

Query parameters:
- `select`: Comma-separated fields to include (e.g., `name,description`)
- `sort`: Field to sort by (prefix with `-` for descending order, e.g., `-name`)
- `page`: Page number for pagination
- `limit`: Number of results per page

Response:

```json
{
  "success": true,
  "count": 3,
  "pagination": {
    "next": {
      "page": 2,
      "limit": 10
    }
  },
  "data": [
    {
      "_id": "5d713995b721c3bb38c1f5d0",
      "name": "Mathematics",
      "slug": "math",
      "description": "Learn mathematics concepts..."
    },
    // More subjects...
  ]
}
```

#### Get single subject

```
GET /api/subjects/:id
```

Response:

```json
{
  "success": true,
  "data": {
    "_id": "5d713995b721c3bb38c1f5d0",
    "name": "Mathematics",
    "slug": "math",
    "description": "Learn mathematics concepts...",
    "chapters": [
      // Chapters data...
    ]
  }
}
```

### Tutors

#### Get all tutors

```
GET /api/tutors
```

Query parameters (same as subjects)

Response:

```json
{
  "success": true,
  "count": 7,
  "pagination": {},
  "data": [
    {
      "_id": "5d713a66ec8f2b88b8f830b8",
      "name": "Professor Einstein",
      "avatar": "einstein-avatar.svg",
      "personality": "Brilliant, curious, and slightly eccentric...",
      "specialization": "Physics and Mathematics",
      "subjects": ["math", "science"]
    },
    // More tutors...
  ]
}
```

#### Get single tutor

```
GET /api/tutors/:id
```

Response:

```json
{
  "success": true,
  "data": {
    "_id": "5d713a66ec8f2b88b8f830b8",
    "name": "Professor Einstein",
    "avatar": "einstein-avatar.svg",
    "personality": "Brilliant, curious, and slightly eccentric...",
    "specialization": "Physics and Mathematics",
    "subjects": ["math", "science"],
    "gradeRange": {
      "min": "9th Grade",
      "max": "12th Grade"
    },
    "languages": ["english", "hindi"]
  }
}
```

### AI Interactions

#### Get AI tutor response

```
POST /api/ai/tutor-response
```

Request body:

```json
{
  "tutorId": "5d713a66ec8f2b88b8f830b8",
  "messages": [
    {
      "content": "Can you explain Newton's laws of motion?",
      "isUser": true
    }
  ],
  "language": "english"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "response": "Newton's laws of motion are three fundamental principles that describe the relationship between an object and the forces acting on it...",
    "tutor": {
      "name": "Professor Einstein",
      "avatar": "einstein-avatar.svg"
    }
  }
}
```

#### Generate quiz questions

```
POST /api/ai/generate-quiz
```

Request body:

```json
{
  "subject": "science",
  "topic": "Newton's Laws of Motion",
  "count": 5,
  "language": "english"
}
```

Response:

```json
{
  "success": true,
  "data": [
    {
      "question": "Which of Newton's laws states that an object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force?",
      "options": ["First Law", "Second Law", "Third Law", "Fourth Law"],
      "correctAnswer": 0
    },
    // More questions...
  ]
}
```

#### Analyze student answer

```
POST /api/ai/analyze-answer
```

Request body:

```json
{
  "question": "What is the formula for calculating force according to Newton's Second Law?",
  "correctAnswer": "F = ma",
  "studentAnswer": "Force equals mass times acceleration",
  "subject": "science",
  "language": "english"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "isCorrect": true,
    "feedback": "Great job! Your answer is correct.",
    "explanation": "You've correctly identified that force equals mass times acceleration, which is the formula F = ma from Newton's Second Law."
  }
}
```

## Error Responses

All endpoints return error responses in the following format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP status codes:
- 400: Bad Request (invalid input)
- 401: Unauthorized (missing or invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource doesn't exist)
- 500: Server Error