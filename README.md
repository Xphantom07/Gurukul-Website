# Gurukul College MERN Website

A stunning, production-ready website for Swaminarayan Gurukul - Bhavnagar built with MERN stack and Bootstrap.

## Project Structure

```
gurukul-college/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── constants.js
│   ├── models/
│   │   ├── Review.js
│   │   ├── Update.js
│   │   ├── Course.js
│   │   └── Department.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── departmentRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── updateRoutes.js
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── HeroSection.js
    │   │   ├── DepartmentsSection.js
    │   │   ├── CoursesSection.js
    │   │   ├── WhyStudySection.js
    │   │   ├── UpdatesSection.js
    │   │   ├── StatsSection.js
    │   │   ├── FacilitiesSection.js
    │   │   ├── PlacementSection.js
    │   │   ├── ReviewsSection.js
    │   │   └── Footer.js
    │   ├── pages/
    │   │   └── Home.js
    │   ├── styles/
    │   │   ├── global.css
    │   │   ├── App.css
    │   │   ├── Navbar.css
    │   │   ├── HeroSection.css
    │   │   ├── DepartmentsSection.css
    │   │   ├── CoursesSection.css
    │   │   ├── WhyStudySection.css
    │   │   ├── StatsSection.css
    │   │   ├── FacilitiesSection.css
    │   │   ├── PlacementSection.css
    │   │   ├── ReviewsSection.css
    │   │   ├── UpdatesSection.css
    │   │   └── Footer.css
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Features

### 🎨 Beautiful UI & Animations
- Smooth scroll animations with AOS (Animate On Scroll)
- Framer Motion animations for interactive elements
- Hover effects on all components
- Gradient backgrounds and modern design
- Responsive design for all devices

### 📱 Responsive Sections
1. **Navbar** - Sticky navigation with smooth scrolling
2. **Hero Section** - Image slider with smooth transitions
3. **Departments** - Interactive department cards with hover effects
4. **Courses** - Horizontal scrolling marquee showcase
5. **Why Study Here** - Feature cards with animations
6. **Latest Updates** - News and announcements
7. **Statistics** - Animated counters for key metrics
8. **Facilities** - Grid layout with hover overlays
9. **Placement Highlights** - Stats and recruiting companies
10. **Reviews** - Student & Alumni testimonials carousel
11. **Footer** - Professional footer with social links

### 🎯 Key Technologies
- **Frontend**: React 18, Bootstrap 5, Framer Motion, AOS
- **Backend**: Node.js, Express, MongoDB
- **Styling**: Custom CSS with animations
- **Additional**: React Router, Axios, React Slick

## Installation & Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI
npm run dev  # For development with nodemon
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gurukul-college
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

## Available Scripts

### Frontend
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

### Backend
- `npm start` - Run production server
- `npm run dev` - Run with nodemon for development
- `npm test` - Run tests

## Design Highlights

### Color Palette
- Primary: #1a56db (Blue)
- Secondary: #4ECDC4 (Teal)
- Accent: #FFE66D (Yellow)
- Dark: #2c3e50
- Light: #ecf0f1

### Animation Effects
- Fade In/Up animations
- Slide transitions
- Hover scale effects
- Floating animations
- Bounce animations
- Gradient animations

## Production Ready

This project is structured for production use with:
- ✅ Modular component architecture
- ✅ Organized folder structure
- ✅ Environment configuration
- ✅ Database models setup
- ✅ API routes structure
- ✅ Professional styling
- ✅ Mobile responsive
- ✅ Performance optimized
- ✅ Clean code standards

## Future Enhancements

- [ ] Connect backend APIs
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Admission portal
- [ ] Student portal
- [ ] Database integration
- [ ] Form validations
- [ ] Email notifications

## License

MIT License - Feel free to use for educational purposes

## Support

For inquiries or support, contact:
- Email: info@gurukulbhavnagar.edu
- Phone: +91 98765 43210

---

Built with ❤️ for Swaminarayan Gurukul - Bhavnagar
