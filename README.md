# Syntecxhub Task 3: Notes App Backend

## 📝 Project Overview
This project is a RESTful backend API that serves as the foundation for a secure, multi-user Notes Application. Built as part of Task 3 for the Syntecxhub Back-End Development Internship, it demonstrates relational database structuring by associating personal notes with specific user accounts. It utilizes JSON Web Tokens (JWT) to ensure users can only create, read, and manage their own data.

## 👨‍💻 Author
**Kushilab Deva Sarma** *B.Tech in Computer Science and Engineering*

## 🛠️ Technology Stack
* **Runtime Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **ODM:** Mongoose (v8)
* **Security:** `bcryptjs` (Password Hashing), `jsonwebtoken` (Auth Tokens)
* **Middleware:** CORS

## ⚙️ Features
* **User Authentication:** Fully functional registration and login system with secure password hashing.
* **Relational Database Design:** Uses Mongoose `ObjectId` referencing and the `populate()` method to permanently tie notes to their creator's user document.
* **Route Protection:** Custom middleware ensures note endpoints are completely locked down and only accessible via a valid JWT.
* **Isolated Data Access:** Users can only query, view, and modify notes that belong to their specific account ID.
* **Soft-Delete Architecture:** Instead of permanently erasing data from the database, the API uses a boolean flag (`isArchived`) to securely hide deleted notes from the user interface.

## 🚀 Installation & Setup

**1. Prerequisites**
Ensure you have the following installed on your machine:
* Node.js
* MongoDB Community Server (Running locally on default port `27017`)

**2. Clone the Repository & Install**
```bash
git clone [https://github.com/Kushilab07/Syntecxhub_Notes_App_Backend.git](https://github.com/Kushilab07/Syntecxhub_Notes_App_Backend.git)
cd Syntecxhub_Notes_App_Backend
npm install
```

**3. Start the Server**
```bash
node server.js
```
The server will start on `http://localhost:3000` and automatically connect to the local MongoDB database (`syntecxhub_notes_db`).

## 🧪 How to Test the API

There are two primary ways to interact with the API endpoints.

### Method 1: Browser-Based UI (Included)
This repository includes a custom frontend client (`index.html`) to test the complete application lifecycle.
1. Ensure the Node.js server is running.
2. Open `index.html` directly in any web browser.
3. Use the interface to **Create an Account** and **Log In**.
4. The panel will automatically swap to the Secure Notes Dashboard.
5. Create notes and observe the `Owner` tag automatically populating via the database relation.
6. Click the Archive button to test the soft-delete functionality. 

### Method 2: Testing via Postman
1. **Authenticate:** Send a `POST` request to `/api/signup` and then `/api/login` to retrieve your Bearer Token.
2. **Create Note:** Send a `POST` to `/api/notes` with a JSON body containing `title` and `content`. Include your token in the `Authorization` header.
3. **Fetch Notes:** Send a `GET` to `/api/notes` to view all notes tied to your specific user ID.
4. **Soft-Delete:** Send a `DELETE` request to `/api/notes/:id` to trigger the archive flag in the database.

## 📂 Folder Structure
```text
Syntecxhub_Week2_Project1/
├── UserModel.js          # Mongoose schema for user accounts
├── NoteModel.js          # Mongoose schema featuring relational references
├── noteController.js     # Logic for note CRUD and soft-deletion
├── authMiddleware.js     # Security guard for verifying JWTs
├── server.js             # Main application entry point and routing
├── index.html            # Frontend UI for rapid lifecycle testing
├── package.json          # Project dependencies and scripts
└── README.md             # Project documentation
```