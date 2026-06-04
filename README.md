# MiniSocial App

A full-stack mini social post application built with **React.js**, **Node.js**, **Express**, and **MongoDB**. Users can create accounts, share text/image posts, view a public feed, like posts, and comment — similar to a lightweight social media platform.

---

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Frontend   | React 18, React Router 6, Axios, Vite           |
| Backend    | Node.js, Express.js                             |
| Database   | MongoDB with Mongoose ODM                       |
| Auth       | JWT (JSON Web Tokens) + bcryptjs                |
| File Upload| Multer (image uploads to `backend/uploads/`)    |
| Styling    | Plain CSS with custom orange/blue/yellow theme  |

---

## Features

### 1. Account Creation & Authentication
- **Signup** — Register with name, email, and password (min 6 chars).
- **Login** — Authenticate with email and password.
- **JWT Token** — On success, a token is stored in `localStorage` and sent with every API request via `Authorization` header.
- **Protected Routes** — Unauthenticated users are redirected to the login page.
- **Persistent Session** — Refreshing the page reads the stored token and fetches the current user.

### 2. Create Post
- Users can create a post with **text**, **image**, or **both**.
- Neither field is mandatory — at least one must be provided.
- Image uploads are handled via `multer` and stored in `backend/uploads/`.
- Supported image formats: JPEG, PNG, GIF, WebP (max 5 MB).

### 3. Public Feed
- Displays all posts from all users, sorted newest first.
- Each post shows:
  - User avatar (first letter of name with gradient background)
  - Username & post creation time
  - Text content (if any)
  - Image content (if any)
  - Like count with heart icon
  - Comment count with bubble icon

### 4. Like / Unlike Posts
- Click the heart button to toggle like/unlike.
- The icon changes from outlined (`🤍`) to filled (`❤️`) when liked.
- Like count updates immediately.

### 5. Comment on Posts
- Expand the comment section by clicking the comment button.
- View all comments on a post (author name + text).
- Post a new comment using the inline input form.
- Comments are stored as embedded subdocuments in each post.

### 6. Delete Post
- Only the post owner can delete their own post.
- A delete button (&times;) appears next to the post header for the owner.
- Clicking it removes the post permanently.

---

## Color Theme

| Color  | Hex       | Usage                               |
| ------ | --------- | ----------------------------------- |
| Orange | `#FF6B35` | Primary — buttons, brand, accents   |
| Blue   | `#1E88E5` | Secondary — links, secondary buttons|
| Yellow | `#FFC107` | Accent — avatar gradients, borders  |

The gradient auth page background combines light shades of all three colors.

---

## Project Structure

```
MiniSocialApp/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection setup
│   ├── middleware/
│   │   └── auth.js                # JWT verification middleware
│   ├── models/
│   │   ├── User.js                # User schema + password hashing
│   │   └── Post.js                # Post schema with embedded comments
│   ├── routes/
│   │   ├── auth.js                # Auth endpoints (/signup, /login, /me)
│   │   └── posts.js               # Post endpoints (CRUD, like, comment)
│   ├── uploads/                   # Uploaded images directory
│   ├── server.js                  # Express app entry point
│   ├── .env                       # Environment variables
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Top navigation bar
│   │   │   ├── PostCard.jsx       # Individual post card display
│   │   │   └── CommentSection.jsx # Comments list + input form
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Auth state management + API calls
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Signup.jsx         # Registration page
│   │   │   ├── Feed.jsx           # Main feed page
│   │   │   └── CreatePost.jsx     # Post creation page
│   │   ├── App.jsx                # Root component with routes
│   │   ├── main.jsx               # App entry point
│   │   └── index.css              # Global styles + color theme
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint    | Auth Required | Description          | Request Body                          | Response                                |
| ------ | ----------- | ------------- | -------------------- | ------------------------------------- | --------------------------------------- |
| POST   | `/signup`   | No            | Register new user    | `{ name, email, password }`           | `{ token, user: { id, name, email } }` |
| POST   | `/login`    | No            | Login existing user  | `{ email, password }`                 | `{ token, user: { id, name, email } }` |
| GET    | `/me`       | Yes           | Get current user     | —                                     | `{ user }`                              |

### Post Routes (`/api/posts`)

| Method | Endpoint         | Auth Required | Description          | Request Body / Params                 | Response                              |
| ------ | ---------------- | ------------- | -------------------- | ------------------------------------- | ------------------------------------- |
| GET    | `/`              | Yes           | Get all posts        | —                                     | `[ { post }, ... ]`                   |
| POST   | `/`              | Yes           | Create a post        | `multipart/form-data`: `text`, `image`| `{ post }`                            |
| POST   | `/:id/like`      | Yes           | Toggle like          | —                                     | `{ likes, likeCount }`                |
| POST   | `/:id/comment`   | Yes           | Add comment          | `{ text }`                            | `{ comments, commentCount }`          |
| DELETE | `/:id`           | Yes           | Delete own post      | —                                     | `{ message }`                         |

---

## How To Run

### Prerequisites
- **Node.js** v18+ installed
- **MongoDB** running locally on port **27017** (or use MongoDB Atlas)

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

The default `backend/.env` file is pre-configured:

```
PORT=5001
MONGO_URI=mongodb://localhost:27017/minisocial
JWT_SECRET=minisocial_jwt_secret
```

> **Note:** Port 5000 is used by macOS AirPlay Receiver, so the app defaults to port **5001**. If port 5001 is also in use, the server automatically tries the next available port.

Change `MONGO_URI` to your MongoDB connection string if needed (e.g., for MongoDB Atlas).

### 3. Start the Backend

```bash
cd backend
npm start
```

Runs on **http://localhost:5001** (or the next available port if 5001 is busy).

### 4. Start the Frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

Runs on **http://localhost:3000** with hot reload. API calls are proxied to port 5001 automatically via Vite config.

---

## Scripts

### Backend

| Command       | Description                              |
| ------------- | ---------------------------------------- |
| `npm start`   | Run in production mode                   |
| `npm run dev` | Run with nodemon (auto-restart on change)|

### Frontend

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start dev server with hot reload     |
| `npm run build` | Build for production (outputs `dist/`)|
| `npm run preview`| Preview the production build locally|

---

## Usage Walkthrough

1. **Open** `http://localhost:3000` — you'll be redirected to the login page.
2. **Sign up** with a name, email, and password.
3. After signup, you're automatically logged in and redirected to the **Feed** page.
4. Click **"+ New Post"** to create your first post — type text and/or upload an image.
5. Back on the Feed, you'll see your post. **Like** it or **comment** on it.
6. Open a second browser / incognito window, sign up as a different user, and interact with the first user's post.
7. Only the post owner sees the **delete (&times;)** button.

---

---

## Windows Compatibility

The application runs on **Windows** without any modifications. Here are some Windows-specific notes:

### ✅ Works Out of the Box
- **Node.js** — runs natively on Windows.
- **MongoDB** — works on Windows. Download from [mongodb.com](https://www.mongodb.com/try/download/community) or use **MongoDB Atlas** (cloud).
- **All npm packages** — no platform-specific dependencies.
- **File paths** — `path.join()` is used everywhere, which resolves correctly on Windows (`\` separator).
- **Multer file uploads** — works on Windows.

### ⚠️ Potential Issues & Fixes

| Issue | Fix |
|---|---|
| **Port 5001 in use** | The server auto-tries the next port. Or edit `backend/.env` and set `PORT=5002` (or any free port), then update `frontend/vite.config.js` to match. |
| **`node_modules` path too long (Windows)** | Use npm 7+ or move the project to a shorter path like `C:\dev\MiniSocialApp`. |
| **MongoDB not starting** | Run `"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath C:\data\db` in an admin terminal. Or use [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud) by setting `MONGO_URI` in `.env`. |
| **Image uploads fail silently** | Make sure the `backend/uploads/` directory exists. If not, create it manually: `mkdir backend\uploads`. |

### Running on Windows

```powershell
# Terminal 1: Start MongoDB
& "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath C:\data\db

# Terminal 2: Start Backend
cd backend
npm start

# Terminal 3: Start Frontend
cd frontend
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## Security Notes

- Passwords are hashed with **bcryptjs** (10 salt rounds) — never stored in plain text.
- JWT tokens expire after **7 days**.
- File uploads are restricted to image types only (JPEG, PNG, GIF, WebP) with a 5 MB limit.
- Protected routes verify the JWT on every request.
- The frontend never exposes the token — it's only sent in the `Authorization` header.
