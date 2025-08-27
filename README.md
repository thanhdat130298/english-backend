# 🎓 English Learning Backend API

A comprehensive REST API for English vocabulary learning with authentication, vocabulary management, suggestions, and review tracking.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd english-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example.js .env
   ```
   
   Edit `.env` file:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Test the API**
   ```bash
   # Make the test script executable
   chmod +x test_api.sh
   
   # Run the test script
   ./test_api.sh
   ```

## 📚 API Documentation

### 📖 Full Documentation
- **API Documentation**: [`API_DOCUMENTATION_V2.md`](./API_DOCUMENTATION_V2.md)
- **CURL Commands**: [`CURL_COMMANDS.md`](./CURL_COMMANDS.md)

### 🔧 Testing Tools
- **Postman Collection**: [`English_Backend_API.postman_collection.json`](./English_Backend_API.postman_collection.json)
- **Test Script**: [`test_api.sh`](./test_api.sh)

## 🏗️ Project Structure

```
english-backend/
├── models/                 # Database models
│   ├── User.js            # User authentication model
│   ├── Vocabulary.js      # Vocabulary management model
│   ├── Suggestion.js      # Suggestion system model
│   └── ReviewProgress.js  # Review tracking model
├── controllers/           # Business logic
│   ├── authController.js  # Authentication logic
│   ├── userController.js  # User management
│   ├── vocabularyController.js # Vocabulary CRUD
│   ├── suggestionController.js # Suggestion system
│   └── reviewController.js     # Review tracking
├── routes/               # API routes
│   ├── auth.js          # Authentication routes
│   ├── user.js          # User routes
│   ├── vocabulary.js    # Vocabulary routes
│   ├── suggestions.js   # Suggestion routes
│   ├── review.js        # Review routes
│   └── translate.js     # Translation routes
├── middleware/          # Middleware
│   └── auth.js         # JWT authentication
├── services/           # External services
│   └── translateService.js # Translation service
├── index.js           # Main server file
├── package.json       # Dependencies
├── env.example.js     # Environment variables template
└── README.md         # This file
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Authentication Flow:
1. **Sign Up**: `POST /api/auth/signup`
2. **Login**: `POST /api/auth/login`
3. **Use Token**: Include `Authorization: Bearer <token>` in headers

### Example:
```bash
# Login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'

# Use token in subsequent requests
curl -X GET http://localhost:5000/api/user/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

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

## 🛣️ API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### User Management
- `GET /api/user/me` - Get current user
- `PUT /api/user/me` - Update current user

### Vocabulary Management
- `POST /api/vocab` - Create vocabulary
- `GET /api/vocab` - List vocabulary (with pagination, search, filtering)
- `PUT /api/vocab/:id` - Update vocabulary
- `DELETE /api/vocab/:id` - Delete vocabulary

### Suggestions
- `GET /api/suggestions` - Get suggestions
- `POST /api/suggestions/add` - Add suggestion to vocabulary

### Review System
- `GET /api/review/flashcards` - Get flashcards
- `POST /api/review/progress` - Update review progress
- `GET /api/review/progress` - Get review progress

### Translation
- `POST /api/translate` - Translate text

## 🧪 Testing

### Using CURL Commands
```bash
# Copy commands from CURL_COMMANDS.md
# Example:
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password123", "name": "Test User"}'
```

### Using Postman
1. Import `English_Backend_API.postman_collection.json`
2. Set environment variables:
   - `base_url`: `http://localhost:5000/api`
   - `token`: Your JWT token
3. Start testing!

### Using Test Script
```bash
# Run the complete test suite
./test_api.sh
```

## 🔧 Development

### Available Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

### Environment Variables
```env
MONGO_URI=mongodb://localhost:27017/english
JWT_SECRET=your_secret_key_here
PORT=5000
```

### Adding New Features
1. Create model in `models/`
2. Create controller in `controllers/`
3. Create routes in `routes/`
4. Update `index.js` to include new routes
5. Update documentation

## 🚨 Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error message",
  "message": "Detailed error information"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Request body validation
- **CORS**: Cross-origin resource sharing
- **Environment Variables**: Secure configuration

## 📈 Performance Features

- **Database Indexing**: Optimized queries
- **Pagination**: Efficient data loading
- **Search**: Full-text search capabilities
- **Caching**: Ready for Redis integration

## 🔄 Future Enhancements

- [ ] Real translation API integration
- [ ] Vocabulary categories/tags
- [ ] Import/export functionality
- [ ] Spaced repetition algorithm
- [ ] Learning analytics dashboard
- [ ] Social features (sharing, leaderboards)
- [ ] Offline support
- [ ] Mobile app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the documentation
2. Run the test script to verify functionality
3. Check server logs for errors
4. Create an issue with detailed information

## 🎯 Quick Test

Test if everything is working:

```bash
# 1. Start the server
npm run dev

# 2. In another terminal, test health endpoint
curl http://localhost:5000/health

# 3. Run the full test suite
./test_api.sh
```

---

**Happy Learning! 🎓**
