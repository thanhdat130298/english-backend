# English Backend API Documentation v2.0

## Base URL
```
http://localhost:5000/api
```

## Authentication

Tất cả API endpoints (trừ auth) đều yêu cầu JWT token trong header:
```
Authorization: Bearer <jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Sign Up
**POST** `/auth/signup`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (Auth Response Schema):**
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "avatarUrl": null
  }
}
```

### 2. Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Auth Response Schema):**
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "avatarUrl": null
  }
}
```

---

## 👤 User Endpoints

### 1. Get Current User
**GET** `/user/me`

**Response (User Schema):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "avatarUrl": null,
  "createdAt": "2023-07-20T10:30:00.000Z",
  "updatedAt": "2023-07-20T10:30:00.000Z"
}
```

### 2. Update Current User
**PUT** `/user/me`

**Request Body:**
```json
{
  "name": "John Smith",
  "avatarUrl": "https://example.com/avatar.jpg"
}
```

**Response (User Schema):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Smith",
  "avatarUrl": "https://example.com/avatar.jpg",
  "createdAt": "2023-07-20T10:30:00.000Z",
  "updatedAt": "2023-07-20T11:00:00.000Z"
}
```

---

## 📚 Vocabulary Endpoints

### 1. Create Vocabulary
**POST** `/vocab`

**Request Body:**
```json
{
  "word": "hello",
  "translation": "xin chào",
  "notes": "formal greeting",
  "topic": "travel"
}
```

**Response (Vocabulary Schema):**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "word": "hello",
  "translation": "xin chào",
  "notes": "formal greeting",
  "topic": "travel",
  "favorite": false,
  "createdAt": "2023-07-20T10:30:00.000Z",
  "updatedAt": "2023-07-20T10:30:00.000Z"
}
```

### 2. Get Vocabulary List
**GET** `/vocab`

**Query Parameters:**
- `page` (optional): Số trang (default: 1)
- `limit` (optional): Số items per page (default: 10)
- `search` (optional): Tìm kiếm theo word hoặc translation
- `topic` (optional): Lọc theo topic
- `favorite` (optional): Lọc theo favorite (true/false)
- `sortBy` (optional): Sắp xếp theo field (default: 'createdAt')
- `sortOrder` (optional): Thứ tự sắp xếp 'asc' hoặc 'desc' (default: 'desc')

**Example:**
```
GET /api/vocab?page=1&limit=5&search=hello&topic=travel&favorite=true
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "word": "hello",
      "translation": "xin chào",
      "notes": "formal greeting",
      "topic": "travel",
      "favorite": true,
      "createdAt": "2023-07-20T10:30:00.000Z",
      "updatedAt": "2023-07-20T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

### 3. Update Vocabulary
**PUT** `/vocab/:id`

**Request Body:**
```json
{
  "word": "hello",
  "translation": "xin chào (updated)",
  "notes": "informal greeting",
  "topic": "business",
  "favorite": true
}
```

**Response (Vocabulary Schema):**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "word": "hello",
  "translation": "xin chào (updated)",
  "notes": "informal greeting",
  "topic": "business",
  "favorite": true,
  "createdAt": "2023-07-20T10:30:00.000Z",
  "updatedAt": "2023-07-20T11:00:00.000Z"
}
```

### 4. Delete Vocabulary
**DELETE** `/vocab/:id`

**Response:**
```
Status: 204 No Content
```

---

## 💡 Suggestion Endpoints

### 1. Get Suggestions
**GET** `/suggestions`

**Query Parameters:**
- `topic` (optional): Lọc theo topic

**Example:**
```
GET /api/suggestions?topic=travel
```

**Response:**
```json
[
  {
    "id": "uuid",
    "topic": "travel",
    "word": "airport",
    "translation": "sân bay"
  },
  {
    "id": "uuid",
    "topic": "travel",
    "word": "hotel",
    "translation": "khách sạn"
  }
]
```

### 2. Add Suggestion to Vocabulary
**POST** `/suggestions/add`

**Request Body:**
```json
{
  "word": "airport",
  "topic": "travel"
}
```

**Response (Vocabulary Schema):**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "word": "airport",
  "translation": "sân bay",
  "notes": null,
  "topic": "travel",
  "favorite": false,
  "createdAt": "2023-07-20T10:30:00.000Z",
  "updatedAt": "2023-07-20T10:30:00.000Z"
}
```

---

## 📖 Review Endpoints

### 1. Get Flashcards
**GET** `/review/flashcards`

**Query Parameters:**
- `limit` (optional): Số flashcards (default: 10)
- `topic` (optional): Lọc theo topic

**Example:**
```
GET /api/review/flashcards?limit=5&topic=travel
```

**Response:**
```json
[
  {
    "vocabId": "uuid",
    "word": "hello",
    "translation": "xin chào"
  },
  {
    "vocabId": "uuid",
    "word": "airport",
    "translation": "sân bay"
  }
]
```

### 2. Update Review Progress
**POST** `/review/progress`

**Request Body:**
```json
{
  "vocabId": "uuid",
  "correct": true,
  "incorrect": false
}
```

**Response (Review Progress Schema):**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "vocabId": "uuid",
  "correctCount": 5,
  "incorrectCount": 2,
  "lastReviewedAt": "2023-07-20T10:30:00.000Z",
  "totalReviews": 7,
  "accuracy": "71.43"
}
```

### 3. Get Review Progress
**GET** `/review/progress`

**Query Parameters:**
- `vocabId` (optional): Lọc theo vocabulary ID

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "vocabId": "uuid",
    "correctCount": 5,
    "incorrectCount": 2,
    "lastReviewedAt": "2023-07-20T10:30:00.000Z",
    "totalReviews": 7,
    "accuracy": "71.43",
    "vocabulary": {
      "_id": "uuid",
      "word": "hello",
      "translation": "xin chào"
    }
  }
]
```

---

## 🔄 Translation Endpoints

### 1. Translate Text
**POST** `/translate`

**Request Body:**
```json
{
  "text": "Hello world",
  "targetLang": "vi"
}
```

**Response:**
```json
{
  "translatedText": "Hello world (translated to vi)"
}
```

---

## 📊 Database Schemas

### User Schema
```json
{
  "id": "uuid",
  "email": "string",
  "passwordHash": "string",
  "name": "string",
  "avatarUrl": "string|null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Auth Response Schema
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "uuid",
    "email": "string",
    "name": "string",
    "avatarUrl": "string|null"
  }
}
```

### Vocabulary Schema
```json
{
  "id": "uuid",
  "userId": "uuid",
  "word": "string",
  "translation": "string",
  "notes": "string|null",
  "topic": "string|null",
  "favorite": "boolean",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Suggestion Schema
```json
{
  "id": "uuid",
  "topic": "string",
  "word": "string",
  "translation": "string"
}
```

### Review Progress Schema
```json
{
  "id": "uuid",
  "userId": "uuid",
  "vocabId": "uuid",
  "correctCount": "number",
  "incorrectCount": "number",
  "lastReviewedAt": "datetime",
  "totalReviews": "number",
  "accuracy": "string"
}
```

---

## 🚨 Error Responses

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "error": "Access denied. No token provided."
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 409 Conflict
```json
{
  "error": "Resource already exists"
}
```

### 500 Internal Server Error
```json
{
  "error": "Error message",
  "message": "Detailed error information"
}
```

---

## 🛠️ Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create .env file:**
   ```bash
   cp env.example.js .env
   ```

3. **Update .env with your values:**
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   ```

4. **Run the server:**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

---

## ✅ Features Implemented

- ✅ User authentication (signup/login)
- ✅ JWT token-based authentication
- ✅ User profile management
- ✅ Vocabulary CRUD operations
- ✅ Vocabulary search and filtering
- ✅ Topic-based vocabulary organization
- ✅ Favorite vocabulary marking
- ✅ Suggestion system
- ✅ Review progress tracking
- ✅ Flashcard system
- ✅ Translation service (mock)

---

## 🔄 Future Enhancements

- 🔄 Real translation API integration
- 🔄 Vocabulary categories/tags
- 🔄 Import/export functionality
- 🔄 Spaced repetition algorithm
- 🔄 Learning analytics dashboard
- 🔄 Social features (sharing, leaderboards)
- 🔄 Offline support
- 🔄 Mobile app
