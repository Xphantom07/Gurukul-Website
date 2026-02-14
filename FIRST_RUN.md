# 🎬 INSTALLATION & FIRST RUN GUIDE

## ⚡ SUPER QUICK START (2 Minutes)

### Option 1: Frontend Only (Recommended for First Time)

```bash
# Navigate to project
cd "e:\MERN\Gurukul College"

# Go to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

Your website opens automatically at: **http://localhost:3000** ✅

---

## 🖥️ FULL SETUP (With Backend)

### Step 1: Frontend Setup
```bash
cd "e:\MERN\Gurukul College\frontend"
npm install
npm start
```
Terminal Output: `Compiled successfully!`
Visit: http://localhost:3000

### Step 2: Backend Setup (New Terminal)
```bash
cd "e:\MERN\Gurukul College\backend"
npm install
npm run dev
```
Terminal Output: `Server running on port 5000`
Visit: http://localhost:5000/api/health

---

## 📋 WHAT YOU'LL SEE

When you run `npm start`, you'll see a beautiful homepage with:

### Section 1: Navigation Bar
- Logo and college name at top left
- Menu items (Home, Departments, Courses, Facilities, Reviews)
- "Admission" button (styled in yellow gradient)
- Sticky effect when scrolling

### Section 2: Hero Section
- Large banner with college images
- Title: "Welcome to Swaminarayan Gurukul"
- Call-to-action button
- Previous/Next buttons to change images
- Dots at bottom to jump to slides

### Section 3: Departments
- 3 cards side by side
  - Science (Red color theme)
  - Commerce (Teal color theme)
  - Humanities (Yellow color theme)
- Each shows: subject list, student count, faculty count
- Cards lift up when you hover over them

### Section 4: Courses Marquee
- 5 colorful cards scrolling left continuously
- Shows: Pre-School, Primary, Secondary, High School, College
- Each has an emoji icon
- Information appears on hover

### Section 5: Why Study Here
- 6 feature cards in a grid
- Icons: Book, Users, Awards, Globe, Heart, Trophy
- Professional descriptions
- Cards grow slightly on hover

### Section 6: Latest Updates
- 3 news/announcement cards
- Color badges showing category
- Date display
- Icon for each update

### Section 7: Statistics
- 4 big numbers that animate from 0 to final count
- Shows: 45 Subjects, 1250 Students, 18 Labs, 150 Faculties
- Triggers animation when you scroll to it
- Color-coded cards

### Section 8: Facilities
- 6 facility cards in a grid
- Placeholder images
- On hover: Shows colored overlay with emoji
- Smooth transitions

### Section 9: Placement Highlights
- 3 stat cards: 95%, ₹12 LPA, 250+
- 15 company name badges below
- Responsive grid layout
- Professional styling

### Section 10: Reviews/Testimonials
- Carousel of 5 student/alumni reviews
- Shows: Avatar, Name, Category (Student/Alumni)
- 5-star ratings
- Quote icon decoration
- Auto-scrolls through reviews

### Section 11: Footer
- Contact information
- Quick links
- Social media icons
- Copyright text

---

## 🎨 Interactive Features You'll Experience

### Hover Effects
- Move mouse over any card → Card lifts up
- Hover over course cards → Information popup appears
- Hover over review cards → Card scales up
- Hover over social icons → Color changes and animation

### Scroll Effects
- Scroll down → Sections fade in smoothly
- Scroll past stats section → Numbers animate from 0 to final value
- Scroll smooth behavior throughout

### Animations
- Page loads → Sections appear one by one
- Icons floating up and down
- Number counters counting up to final values
- Cards bouncing gently
- Images zooming slightly in background

### Interactive Elements
- Click "Previous/Next" on hero → Images change smoothly
- Click department cards → (Structure ready for modal)
- Click social icons → Links to social media (test with dev tools)
- All links are clickable and styled

---

## 🖼️ VISUAL LAYOUT

```
┌─────────────────────────────────────────┐
│        STICKY NAVBAR                    │  ← Stays at top when scrolling
│  Logo | Home | Depts | Courses | Admit  │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│                                         │
│      HERO SECTION (Image Slider)        │  ← Auto-scrolling images
│                                         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│     DEPARTMENTS (3 Cards Side by Side)   │  ← Color-coded cards
│  Science | Commerce | Humanities        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│   COURSES (Horizontal Scrolling Cards)   │  ← Infinite marquee
│ [🎈] [📚] [📖] [🎓] [🏆] ...          │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  WHY STUDY HERE (6 Feature Cards Grid)   │  ← Hover to lift
│  📚 👥 🏆 🌍 ❤️ 🏅                   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│    LATEST UPDATES (3 News Cards)         │  ← Category badges
│  [News] [Event] [Announcement]           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  STATISTICS (4 Animated Counters)        │  ← Count up on scroll
│    45      1250      18      150         │
│ Subjects Students  Labs   Faculties      │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│   FACILITIES (6 Cards with Overlays)     │  ← Hover shows icon
│  Labs | Classrooms | Sports | etc        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  PLACEMENT (Stats + 15 Company Badges)   │  ← Grid of logos
│         95% | ₹12 LPA | 250+             │
│    Google | Microsoft | Amazon | etc     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  REVIEWS (Carousel of Testimonials)      │  ← Auto-scrolling
│  "Gurukul has transformed my journey..." │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│              FOOTER                     │  ← Dark background
│  About | Links | Contact | Social Media  │
└─────────────────────────────────────────┘
```

---

## 🎯 COMMON FIRST ACTIONS

### 1. Change Homepage Content
Edit `frontend/src/components/DepartmentsSection.js`:
```javascript
const departments = [
  {
    id: 1,
    name: 'Your Department',  // Change this
    code: 'YOUR_CODE',         // Change this
    // ...
  }
]
```

### 2. Update Contact Information
Edit `frontend/src/components/Footer.js`:
```javascript
<li><FaPhone /> +91 YOUR_NUMBER</li>
<li><FaEnvelope /> your_email@college.edu</li>
```

### 3. Add Real Images
1. Place images in: `frontend/src/assets/images/`
2. Update import paths in components
3. Update image URLs in sections

### 4. View Source Code
All components are in: `frontend/src/components/`
All styles are in: `frontend/src/styles/`

---

## ❓ TROUBLESHOOTING

### Issue: "npm command not found"
**Solution**: Install Node.js from nodejs.org

### Issue: "Port 3000 already in use"
**Solution**: 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <number> /F

# Or just use a different port
PORT=3001 npm start
```

### Issue: "Module not found" error
**Solution**: Delete and reinstall
```bash
rm -rf node_modules
npm install
npm start
```

### Issue: Images not showing
**Solution**:
1. Check image paths in components
2. Ensure images are in `frontend/src/assets/images/`
3. Clear browser cache (Ctrl+Shift+Delete)

### Issue: Styles not applying
**Solution**:
1. Check CSS file names match component imports
2. Restart dev server (Ctrl+C, then `npm start`)
3. Clear browser cache

---

## 📊 PROJECT FILES YOU CAN EDIT

### Easy to Customize:
- `frontend/src/components/Navbar.js` - Navigation content
- `frontend/src/components/Footer.js` - Contact info
- `frontend/src/components/DepartmentsSection.js` - Department info
- `frontend/src/utils/dummyData.js` - All dummy content

### Medium Difficulty:
- `frontend/src/styles/*.css` - Colors, sizes, animations
- `frontend/src/components/*.js` - Component structure

### Advanced:
- `backend/models/*.js` - Database schemas
- `backend/routes/*.js` - API endpoints
- `backend/server.js` - Server configuration

---

## 🎓 LEARNING RESOURCES

### Inside Project:
- README.md - Full documentation
- QUICK_START.md - Quick reference
- SETUP.md - Detailed setup
- PROJECT_SUMMARY.md - What's included
- FEATURES.md - All features list
- INDEX.md - Navigation guide

### To Learn More:
- React: https://react.dev
- Bootstrap: https://getbootstrap.com
- Framer Motion: https://framer.com/motion
- CSS Animations: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations

---

## ✅ VERIFICATION CHECKLIST

After running `npm start`, you should see:

- [ ] Browser opens to http://localhost:3000
- [ ] Page loads without errors
- [ ] Navbar appears at top
- [ ] Hero section with images shows
- [ ] Departments section with 3 cards
- [ ] Courses marquee scrolling
- [ ] Statistics numbers animate when scrolling to them
- [ ] Hover effects work on all cards
- [ ] Footer appears at bottom
- [ ] All text is readable
- [ ] No console errors (press F12)
- [ ] Responsive on mobile (press F12, toggle device toolbar)

---

## 🚀 NEXT STEPS AFTER FIRST RUN

1. **Explore the Code**
   - Open VSCode
   - Browse component files
   - Understand the structure

2. **Make Small Changes**
   - Change a color in CSS
   - Update contact info
   - Modify a heading

3. **Deploy**
   - Build for production: `npm run build`
   - Upload to Vercel or Netlify

4. **Backend**
   - Set up MongoDB
   - Run backend server
   - Test API endpoints

5. **Customize**
   - Add real images
   - Update content
   - Connect real data

---

## 🎉 YOU'RE ALL SET!

Your Swaminarayan Gurukul College website is ready to view and customize.

### Run These Commands:
```bash
cd "e:\MERN\Gurukul College\frontend"
npm install
npm start
```

### What Happens:
1. Dependencies install (takes 1-2 minutes first time)
2. Development server starts
3. Browser opens to your website
4. You see the beautiful homepage with all sections!

---

**That's it! Enjoy your website! 🎉🚀**

For detailed help, see QUICK_START.md or README.md

Built with ❤️ for Swaminarayan Gurukul - Bhavnagar
