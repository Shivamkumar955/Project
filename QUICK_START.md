# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Start MongoDB
Make sure MongoDB is running on your system:
- **Windows**: MongoDB should be running as a service
- **Mac/Linux**: Run `mongod` or start MongoDB service
- **Cloud**: If using MongoDB Atlas, you're all set!

### Step 2: Backend Setup
```bash
cd backend
npm install          # Already done!
npm start            # Starts server on http://localhost:5000
```

### Step 3: Frontend Setup (New Terminal)
```bash
cd frontend
npm install          # Already done!
npm start            # Starts React app on http://localhost:3000
```

### Step 4: Create Admin User (Optional)
In the backend directory:
```bash
npm run create-admin
```

This creates:
- Email: `admin@evoting.com`
- Password: `admin123`
- Government ID: `ADMIN001`

### Step 5: Test the Application

1. **Register a Voter**: Go to http://localhost:3000/register
2. **Login**: Use your credentials or admin credentials
3. **Vote**: Select a candidate and cast your vote
4. **Admin Dashboard**: Login as admin to manage candidates and view results

## 📝 Important Notes

- Backend runs on port **5000**
- Frontend runs on port **3000**
- MongoDB should be on default port **27017** (or update `.env`)
- Change the JWT_SECRET in `backend/.env` for production!

## 🐛 Troubleshooting

**MongoDB Connection Error?**
- Check if MongoDB is running
- Verify `MONGODB_URI` in `backend/.env`

**Port Already in Use?**
- Change `PORT` in `backend/.env` for backend
- React will auto-suggest alternative port for frontend

**Can't Login?**
- Make sure backend is running
- Check browser console for errors
- Verify JWT_SECRET is set in `.env`

## ✅ What's Included

- ✅ Complete backend API with authentication
- ✅ React frontend with all pages
- ✅ Secure voting system (one vote per user)
- ✅ Admin dashboard with charts
- ✅ Real-time results
- ✅ Voter management
- ✅ Candidate management

Enjoy your secure e-voting system! 🗳️

