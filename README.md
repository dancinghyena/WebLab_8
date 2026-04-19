# Course Management API

A complete RESTful API for managing courses (Udemy-style), built with Express.js, MongoDB, and Mongoose.

## Project Structure

```
CourseManagementAPI/
├── models/
│   └── courseSchema.js       # Mongoose schema and model
├── routes/
│   └── courseRoutes.js       # All CRUD routes separated using Express Router
├── app.js                    # Main Express server
├── testData.js              # Script to seed database with sample data
├── package.json             # Project dependencies
└── README.md               # This file
```

## Setup Instructions

### 1. MongoDB Cloud Setup
Before running the application, set up MongoDB on MongoDB Cloud (Atlas):

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and project
3. Create a cluster
4. Create a database user with username and password
5. Get your connection string (should look like):
   ```
   mongodb+srv://username:password@cluster0.mongodb.net/courseManagement?retryWrites=true&w=majority
   ```

### 2. Configure Environment Variables
Create a file named `.env` inside `CourseManagementAPI/` (you can copy `.env.example`) and set:

```bash
DATABASE_URL="your mongodb connection string here"
PORT=5000
```

### 3. Install Dependencies
Dependencies are already installed via `npm install express mongoose`

### 4. Seed Database (Optional)
To add sample course data to the database:
```bash
npm run seed
```

### 5. Start the Server
```bash
npm start
```
Server will run on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 1. Create a Course
**POST** `/courses`

Request Body:
```json
{
  "title": "Complete Web Development Bootcamp",
  "description": "Learn HTML, CSS, JavaScript, Node.js, and MongoDB",
  "instructorName": "John Smith",
  "price": 99.99,
  "category": "Web Development"
}
```

Response (201):
```json
{
  "success": true,
  "message": "Course created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete Web Development Bootcamp",
    "description": "Learn HTML, CSS, JavaScript, Node.js, and MongoDB",
    "instructorName": "John Smith",
    "price": 99.99,
    "category": "Web Development",
    "enrolledStudents": 0,
    "createdAt": "2024-04-18T10:30:00.000Z"
  }
}
```

### 2. Get All Courses
**GET** `/courses`

Response (200):
```json
{
  "success": true,
  "message": "Found 6 course(s)",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Complete Web Development Bootcamp",
      "description": "Learn HTML, CSS, JavaScript, Node.js, and MongoDB",
      "instructorName": "John Smith",
      "price": 99.99,
      "category": "Web Development",
      "enrolledStudents": 5420,
      "createdAt": "2024-04-18T10:30:00.000Z"
    }
    // ... more courses
  ]
}
```

### 3. Get a Single Course by ID
**GET** `/courses/:id`

Example: `GET /courses/507f1f77bcf86cd799439011`

Response (200):
```json
{
  "success": true,
  "message": "Course found",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete Web Development Bootcamp",
    "price": 99.99,
    "enrolledStudents": 5420
  }
}
```

### 4. Get Courses by Category
**GET** `/courses/category/:category`

Categories: `Web Development`, `Design`, `Marketing`, `Data Science`, `Mobile Development`, `Other`

Example: `GET /courses/category/Web%20Development`

Response (200):
```json
{
  "success": true,
  "message": "Found 2 course(s) in Web Development",
  "data": [ ... ]
}
```

### 5. Update a Course
**PUT** `/courses/:id`

Example: `PUT /courses/507f1f77bcf86cd799439011`

Request Body (update fields):
```json
{
  "price": 129.99,
  "enrolledStudents": 6000
}
```

Response (200):
```json
{
  "success": true,
  "message": "Course updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete Web Development Bootcamp",
    "price": 129.99,
    "enrolledStudents": 6000
  }
}
```

### 6. Delete a Course
**DELETE** `/courses/:id`

Example: `DELETE /courses/507f1f77bcf86cd799439011`

Response (200):
```json
{
  "success": true,
  "message": "Course deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete Web Development Bootcamp"
  }
}
```

### 7. Enroll a Student
**POST** `/courses/:id/enroll`

Example: `POST /courses/507f1f77bcf86cd799439011/enroll`

Response (200):
```json
{
  "success": true,
  "message": "Student enrolled successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete Web Development Bootcamp",
    "enrolledStudents": 5421
  }
}
```

## Course Schema

```javascript
{
  title: String,              // Required
  description: String,        // Required
  instructorName: String,     // Required
  price: Number,              // Required, min: 0
  category: String,           // Required, enum: ['Web Development', 'Design', 'Marketing', 'Data Science', 'Mobile Development', 'Other']
  enrolledStudents: Number,   // Default: 0, min: 0
  createdAt: Date             // Auto-generated
}
```

## Testing the API

### Using cURL
```bash
# Get all courses
curl http://localhost:5000/api/courses

# Create a course
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"My Course","description":"Description","instructorName":"John","price":99.99,"category":"Web Development"}'

# Get a specific course (replace ID)
curl http://localhost:5000/api/courses/YOUR_COURSE_ID

# Update a course
curl -X PUT http://localhost:5000/api/courses/YOUR_COURSE_ID \
  -H "Content-Type: application/json" \
  -d '{"price":129.99}'

# Delete a course
curl -X DELETE http://localhost:5000/api/courses/YOUR_COURSE_ID
```

### Using Postman
1. Import the endpoints listed above
2. Set request type (GET, POST, PUT, DELETE)
3. Add JSON body for POST/PUT requests
4. Send and view responses

## Features Implemented

✅ **Express Server** - RESTful API running on port 5000
✅ **MongoDB Integration** - Using Mongoose ODM
✅ **Express Router** - Routes separated into modules
✅ **CRUD Operations**:
  - CREATE: POST /courses
  - READ: GET /courses, GET /courses/:id, GET /courses/category/:category
  - UPDATE: PUT /courses/:id
  - DELETE: DELETE /courses/:id
✅ **Schema Validation** - Required fields, data types, enums
✅ **Error Handling** - Comprehensive error responses
✅ **Sample Data** - 6 courses included in testData.js
✅ **Bonus Features**:
  - Filter by category
  - Enroll student (increment counter)
  - Timestamp on creation

## Key Learning Points

1. **Middleware** - Using express.json() and custom error handlers
2. **Routers** - Organizing routes in separate files with Express.Router
3. **MongoDB Schemas** - Defining data structure with Mongoose
4. **CRUD Operations** - Full implementation with async/await
5. **Error Handling** - Try-catch blocks and proper HTTP status codes
6. **RESTful API Design** - Proper HTTP verbs and status codes

## Script Commands

```bash
npm start    # Start the server
npm run seed # Seed database with sample data
```

## Notes

- The server will log connection status on startup
- All errors are caught and return appropriate HTTP status codes
- Timestamps are automatically added to all courses
- The database connection must be established before the server can accept requests

## Troubleshooting

1. **MongoDB Connection Error**: Verify your connection string and MongoDB account credentials
2. **Port Already in Use**: Change PORT in app.js if 5000 is occupied
3. **Module Not Found**: Run `npm install` to ensure all dependencies are installed
4. **Invalid Category**: Use one of the predefined categories when creating/updating courses

---
Happy Coding! 🚀
