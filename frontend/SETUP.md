# Frontend Setup Guide

## Installation

1. Ensure Node.js is installed from https://nodejs.org/

2. Navigate to frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

## Configuration

The frontend is configured to connect to the backend at `http://localhost:5000`

This is set in two places:

1. **package.json** - Proxy for development:
```json
"proxy": "http://localhost:5000"
```

2. **src/services/api.js** - API base URL:
```javascript
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  ...
});
```

## Running the Application

### Development Mode
```bash
npm start
```

This will:
- Start development server on http://localhost:3000
- Open browser automatically
- Enable hot reload for code changes

### Production Build
```bash
npm run build
```

Creates optimized build in `build/` folder

## Prerequisites

Before starting frontend, make sure:

1. Backend server is running on http://localhost:5000:
```bash
# In backend directory
npm run dev
```

2. MongoDB is running and accessible

3. Update backend address in code if using different port

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── ComplaintForm.js
│   │   ├── FeedbackForm.js
│   │   ├── ComplaintsList.js
│   │   ├── FeedbackList.js
│   │   ├── AllComplaintsList.js
│   │   └── AllFeedbackList.js
│   ├── pages/
│   │   ├── LandingPage.js
│   │   ├── StudentLogin.js
│   │   ├── StudentRegister.js
│   │   ├── StudentDashboard.js
│   │   ├── TeacherLogin.js
│   │   ├── TeacherRegister.js
│   │   └── TeacherDashboard.js
│   ├── services/
│   │   └── api.js (API configuration)
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── navbar.css
│   │   ├── auth.css
│   │   ├── landing.css
│   │   ├── forms.css
│   │   ├── dashboard.css
│   │   └── lists.css
│   ├── App.js
│   └── index.js
├── package.json
└── .gitignore
```

## Application Flow

### Landing Page
- Choose between Student or Teacher
- Links to login or register

### Student Flow
1. Register → Login → Dashboard
2. Dashboard Features:
   - File Complaints
   - View own complaints
   - Give Feedback
   - View own feedback
   - View all complaints

### Teacher Flow
1. Register → Login → Dashboard
2. Dashboard Features:
   - View all complaints
   - Update complaint status
   - View all feedback

## Key Features

### Authentication
- Separate login pages for students and teachers
- JWT token stored in localStorage
- Automatic token inclusion in API requests
- Token validation on app load

### Forms
- Complaint form with category selection
- Feedback form with 5-star rating
- Anonymous feedback option
- Form validation

### Dashboards
- Tab-based navigation
- Real-time data fetching
- Status badges
- Edit/Delete functionality

## Styling

The application uses CSS Grid and Flexbox for responsive design.

Color Scheme:
- Primary: `#667eea` (purple-blue)
- Secondary: `#764ba2` (darker purple)
- Success: `#28a745` (green)
- Danger: `#dc3545` (red)
- Warning: `#ffc107` (yellow)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend not connecting
- Check if backend is running on port 5000
- Update `baseURL` in `src/services/api.js`
- Check browser console for CORS errors

### Blank page
- Open developer console (F12)
- Check for JavaScript errors
- Clear browser cache and hard reload

### Authentication not working
- Check if token is saved in localStorage (F12 → Application → Local Storage)
- Verify JWT token is valid
- Check if backend is returning token

### Styling not loading
- Clear `node_modules` and `package-lock.json`
- Reinstall: `npm install`
- Check CSS file paths

## Development Tips

1. **React DevTools Browser Extension** - For debugging components
2. **Redux DevTools** - For state management (if added)
3. **Network Tab** - Check API requests/responses
4. **Console** - Check for errors and logs

## Deployment

### Using Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Using Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Using GitHub Pages
Configure `package.json` homepage and deploy

## Environment Variables

For production, create `.env` file:
```
REACT_APP_API_URL=https://your-backend-url
```

## Performance

- Code splitting with React.lazy
- Optimized bundle size
- CSS optimization
- Image optimization

## Security

- HTTPS only in production
- Secure token storage (consider httpOnly cookies)
- CORS properly configured
- Input validation
- XSS protection

## Support

For issues:
1. Check browser console for errors
2. Check backend API responses
3. Verify backend is running
4. Review React DevTools
