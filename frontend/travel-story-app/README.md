# Travel Tales

A full-stack travel journal web application where users can capture, manage, and relive their travel memories with stories, photos, and visited locations.

---

##  Features

-  User authentication (Register / Login) with JWT
-  Create, edit, and delete travel stories
-  Image upload via Cloudinary
-  Tag visited locations per story
-  Mark stories as favourites
-  Search stories by title, content, or location
-  Filter stories by date range
-  Responsive UI built with React + Tailwind CSS

---

##  Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React | UI framework |
| Tailwind CSS | Styling |
| React Router | Client-side routing |
| Axios | HTTP requests |
| React Modal | Modal dialogs |
| React Day Picker | Date selection |
| Moment.js | Date formatting |
| React Toastify | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | Server framework |
| MongoDB + Mongoose | Database |
| JWT | Authentication |
| bcrypt | Password hashing |
| Cloudinary | Image storage |
| Multer | File upload handling |
| dotenv | Environment variables |
| CORS | Cross-origin requests |

---

##  Project Structure

```
travel-story/
├── backend/        # API & database
├── frontend/       # React app
```

---

##  Getting Started



### 1. Clone the repository

```bash
git clone https://github.com/thrisha339/Travel-Tales.git
cd travel-story
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_jwt_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Start the backend server:

```bash
npm start
```

Server runs on **http://localhost:8000**

---

### 3. Frontend Setup

```bash
cd frontend/travel-story-app
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

---

### 4. Build for Production

```bash
cd frontend/travel-story-app
npm run build
```

The backend serves the built frontend from `frontend/travel-story-app/dist/`.

---



##  Deployment

This app is structured to be deployed as a single service:

1. Build the React frontend (`npm run build`)
2. The Express backend serves the built frontend statically
3. Deploy the `backend/` folder to your hosting provider (Railway, Render, etc.)
4. Set all environment variables on the hosting platform



##  Acknowledgements

- [Cloudinary](https://cloudinary.com/) for image hosting
- [MongoDB Atlas](https://www.mongodb.com/atlas) for cloud database
- [React Day Picker](https://react-day-picker.js.org/) for the calendar component