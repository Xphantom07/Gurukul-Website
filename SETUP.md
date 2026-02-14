# Development Setup Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Git

## Backend Installation

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Update MongoDB URI in .env:
```
MONGODB_URI=mongodb://localhost:27017/gurukul-college
```

5. Start backend server:
```bash
npm run dev
```
Backend will run on: http://localhost:5000

## Frontend Installation

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```
Frontend will run on: http://localhost:3000

## Project Features Implemented

### Completed Components:
✅ Responsive Navbar with smooth scroll
✅ Hero section with image slider
✅ Departments section (Science, Commerce, Humanities)
✅ Courses offered (Pre-School to College)
✅ Why Study at Gurukul section
✅ Latest Updates & News section
✅ Statistics section with animated counters
✅ Facilities showcase (Labs, Classrooms, Sports, etc.)
✅ Placement Highlights with company badges
✅ Reviews carousel (Student & Alumni)
✅ Professional Footer with social links

### Animation Effects:
- Fade in/up animations
- Smooth hover effects
- Scaling animations
- Floating animations
- Gradient effects
- Pulse animations
- Scroll-triggered animations (AOS)

### Design Features:
- Modern gradient backgrounds
- Professional color scheme
- Responsive grid layouts
- Interactive cards with hover states
- Beautiful typography
- Shadow effects
- Border radius styling
- Smooth transitions

## Dummy Data Included

All sections have dummy data:
- 3 Departments with student counts
- 5 Courses levels
- 6 Facilities with descriptions
- Placement statistics (95% rate, ₹12 LPA avg)
- 15 Recruiting companies
- 5 Student/Alumni reviews
- Latest 3 updates/announcements

## Images Location

Place your images in:
- `frontend/src/assets/images/`

Currently used:
- logo.png (from root folder)
- slide1.png (from root folder)
- slide2.png (from root folder)

## Production Build

To build for production:

```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/build/` folder.

## Backend API Endpoints (Ready to Implement)

- POST `/api/auth/login` - User login
- POST `/api/auth/register` - User registration
- GET `/api/courses` - Get all courses
- GET `/api/departments` - Get all departments
- GET `/api/reviews` - Get all reviews
- GET `/api/updates` - Get latest updates

## Next Steps

1. Connect MongoDB and test database
2. Implement API controllers
3. Add authentication
4. Create admin dashboard
5. Build admission form
6. Add email notifications
7. Deploy to cloud (Vercel/Heroku)

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Node Modules Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Connection Error
- Ensure MongoDB is running locally or update MONGODB_URI in .env
- Check MongoDB connection string format

## Performance Tips

- Images are lazy loaded
- CSS is optimized with minification
- Components are code-split for faster loading
- Bootstrap grid system used for responsive design
- Animations use GPU acceleration

---

Happy Development! 🚀
