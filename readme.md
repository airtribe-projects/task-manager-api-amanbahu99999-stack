# Task Manager API

A simple RESTful API built with Node.js and Express.js using in-memory storage.

## Setup
npm install
node server.js

## API Endpoints

Create Task  
POST /tasks  

Get All Tasks  
GET /tasks  

Get Task by ID  
GET /tasks/:id  

Update Task  
PUT /tasks/:id  

Delete Task  
DELETE /tasks/:id  

## Notes
Data is stored in memory and resets when the server restarts.

## Testing
npm run test