# 🚀 Tech Innovators - Student Team Members Management Application

## 📋 Project Overview
This is a full-stack Web Application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). It serves as a comprehensive directory to manage student team members, showcasing complete CRUD (Create, Read, Update, Delete) functionality, RESTful API integration, and file handling for image uploads.

## 🛠️ Technology Stack
* **Frontend:** React.js, React Router DOM, Axios, CSS3
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (using Mongoose for object modeling)
* **Middleware/Tools:** Multer (for multipart/form-data image uploads), CORS

## ✨ Key Features
* **Interactive Dashboard:** A clean, responsive landing page with intuitive navigation.
* **Member Registration:** A robust form capturing extensive student details (Roll Number, Degree, Project Details, Hobbies, Internships, etc.) alongside professional profile image uploads.
* **Global Directory:** Fetches and displays all registered members dynamically from the MongoDB database in a grid layout.
* **Detailed Profiles:** Dynamic routing allows users to view an expanded profile card for individual members using their unique database ID.
* **Data Management:** Includes administrative functionality to permanently delete a member's record and their associated physical image file from the server.

---

## 💻 Installation & Setup Guide

### Prerequisites
* Node.js installed on your local machine.
* MongoDB Compass installed and running locally on the default port `27017`.

### 1. Clone the Repository
'''bash
git clone [https://github.com/J-siddharth-varma/Tech-Innovators.git](https://github.com/J-siddharth-varma/Tech-Innovators.git)
cd Tech-Innovators

2. Backend Setup
Navigate to the backend directory, install dependencies, and start the server. Ensure you have an uploads folder created to store images.
cd backend
mkdir uploads
npm install
node server.js
The backend API will start running on http://localhost:5000

3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, install dependencies, and launch the React app.
cd frontend
npm install
npm start
The React application will automatically open in your browser at http://localhost:3000


📡 API Endpoints Documentation MethodEndpoint Description
GET/api/membersFetches an array of all team members stored in the database.
GET/api/members/:idRetrieves the full document details of a specific member by ID.
POST/membersAdds a new member.
Requires form data including an image file.
DELETE/api/members/:idDeletes a specific member's database record and local image file.
