


 RUN PROJECT
npx nodemon src/app.js


 COMPLETE FEATURES READY
 JWT Authentication
 Role Based Access
 Pagination
 Protected Routes
 Swagger
 Error Handling

 # Testing Tools
 1. Postman
 2. Thunder Client


Request:
POST /api/auth/register
 Response:
{
  "message": "User registered successfully"
}

 2️ Login API Output

 Request:
POST /api/auth/login

 Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
 

3️. Create Task Output
{
  "_id": "65fd1234abc",
  "title": "Learn Backend",
  "description": "Complete assignment",
  "status": "pending",
  "userId": "65fd9876xyz",
  "createdAt": "2026-02-19T10:00:00.000Z",
  "updatedAt": "2026-02-19T10:00:00.000Z"
}


4️. Get All Tasks (With Pagination)
GET /api/tasks?page=1&limit=2
 Response:
{
  "total": 5,
  "page": 1,
  "pages": 3,
  "tasks": [
    {
      "_id": "1",
      "title": "Task 1",
      "status": "pending"
    },
    {
      "_id": "2",
      "title": "Task 2",
      "status": "completed"
    }
  ]
}

5️ Delete Task Output
{
  "message": "Task deleted"
}

Example:
{
  "message": "Access denied"
}

 Final Output Format
JSON Response
↓
Status Code (200, 201, 401, 403, 404)
↓
Data or Message
Ab main aapko Postman me exactly kya dalna hai (Route + Method + Body + Output) step-by-step bata raha hoon.

🔥 BASE URL
http://localhost:5000

1️. REGISTER USER
 Method:
POST
 URL:
http://localhost:5000/api/auth/register

 Body (JSON):
{
  "name": "Santosh",
  "email": "santosh@gmail.com",
  "password": "123456",
  "role": "user"
}

 Output:
{
  "message": "User registered successfully"
}

2️. LOGIN USER
 Method: POST
 URL:
http://localhost:5000/api/auth/login
 Body:

{
  "email": "santosh@gmail.com",
  "password": "123456"
}
 Output:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

 IMPORTANT (Protected Routes)
Headers me add karo:
Authorization : Bearer YOUR_TOKEN

3️. CREATE TASK
 Method: POST
 URL: http://localhost:5000/api/tasks
 Body:
{
  "title": "Learn Node",
  "description": "Complete backend project",
  "status": "pending"
}
 Output:
{
  "_id": "...",
  "title": "Learn Node",
  "status": "pending",
  "userId": "...",
  "createdAt": "...",
  "updatedAt": "..."
}

4️. GET ALL TASKS (Pagination)
 Method: GET
 URL: http://localhost:5000/api/tasks?page=1&limit=5

 Output:
{
  "total": 1,
  "page": 1,
  "pages": 1,
  "tasks": [...]
}
5️. GET SINGLE TASK
 Method: GET
URL: http://localhost:5000/api/tasks/TASK_ID

6️. UPDATE TASK
 Method: PUT
 URL: http://localhost:5000/api/tasks/TASK_ID
 Body:
{
  "status": "completed"
}

7️ DELETE TASK
 Method:
DELETE
 URL:
http://localhost:5000/api/tasks/TASK_ID
 Output:
{
  "message": "Task deleted"
}

 ERROR Examples
 No Token:
{
  "message": "No token provided"
}
 Wrong User:
{
  "message": "Access denied"
}
