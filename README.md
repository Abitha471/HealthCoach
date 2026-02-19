<<<<<<< HEAD
# Personal Health Coach - Web Application

A comprehensive web-based personal health coaching application with user authentication, health tracking, and wellness management features.

## 📁 Project Structure

```
personal_health_coach_vscode/
├── index.html              # Landing/home page
├── login.html              # Sign in page
├── signup.html             # User registration page
├── forgot-password.html    # Password reset page
├── dashboard.html          # Main user dashboard (post-login)
├── styles.css              # Shared styling
├── script.js               # Shared functionality
└── README.md               # This file
```

## 🌐 Pages Overview

### 1. **index.html** - Landing Page
- Welcome screen with hero section
- Features showcase (Track Progress, Personalized Goals, Nutrition Plans, Wellness Tips)
- Call-to-action buttons for Sign Up and Sign In
- Navigation to other pages
- Responsive design

### 2. **login.html** - Sign In Page
- Email and password login
- Remember me option
- Forgot password link
- Social login options (Google, Facebook UI)
- Form validation
- Error/success messages

### 3. **signup.html** - Registration Page
- User registration form with fields:
  - First Name & Last Name
  - Email Address
  - Age
  - Health Goal (Weight Loss, Muscle Gain, General Fitness, Wellness, Nutrition)
  - Password with strength indicator
  - Confirm Password
  - Terms & Conditions agreement
- Real-time password strength checking
- Form validation with error messages
- Automatic redirect to dashboard after successful signup

### 4. **forgot-password.html** - Password Reset
- Multi-step password reset process:
  - Step 1: Email verification
  - Step 2: Verification code (OTP)
  - Step 3: New password entry with strength meter
  - Step 4: Success confirmation
- Password strength indicator
- Code verification system

### 5. **dashboard.html** - Main Dashboard
- Welcome header with current date
- Today's Metrics displaying:
  - Calories Burned
  - Steps
  - Heart Rate
  - Water Intake
- Active Goals with progress bars
- Recent Workouts section
- Nutrition Tracker with meal logging
- Progress Charts
- Daily Wellness Tips
- User Profile section
- Logout functionality

## 🎨 Features

### Design Elements
- **Natural Green Theme**: Eco-friendly color palette inspired by nature and health
- Responsive grid layouts
- Smooth animations and transitions
- Interactive cards and components
- Mobile-friendly design
- Clean and intuitive UI

### Functionality
- **Form Validation**: Email, password strength, age verification
- **Local Storage**: User data persistence using browser storage
- **Session Management**: Login/logout functionality
- **Password Security**: Strength indicator and confirmation matching
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Navigation**: Animated transitions between sections

## 🚀 Quick Start

1. **Open in Browser**:
   - Open `index.html` in your web browser to start

2. **Navigation Flow**:
   ```
   index.html (Home)
   ├── Sign In → login.html
   ├── Sign Up → signup.html
   ├── Forgot Password → forgot-password.html
   └── After Login → dashboard.html
   ```

3. **Test Demo Credentials**:
   - Email: `demo@example.com`
   - Password: `password123`

## 📋 Form Requirements

### Sign Up Validation
- First Name: Required
- Last Name: Required
- Email: Valid email format (example@domain.com)
- Age: Minimum 13 years old
- Password: Minimum 8 characters
- Password Confirmation: Must match password field
- Terms: Must be checked

### Sign In Validation
- Email: Valid email format
- Password: Minimum 6 characters
- Optional: Remember me checkbox

### Forgot Password
- Email: Valid email format
- Verification Code: 6 digits
- New Password: Minimum 8 characters with strength requirements

## 🛠️ Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and flexbox/grid
- **JavaScript (Vanilla)**: No dependencies, pure JS for functionality
- **Local Storage**: Client-side data persistence

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px
- Small Mobile: Below 480px

## 🎯 Key Components

### Reusable CSS Classes
- `.btn`, `.btn-primary`, `.btn-secondary`: Button styles
- `.card`: Card container with shadow
- `.form-group`: Form field wrapper
- `.error-message`: Error text styling
- `.stat`: Statistics display
- `.progress-bar`: Progress indicator

### JavaScript Utilities
- `validators`: Email, password, phone validation
- `storage`: LocalStorage helper functions
- `userManager`: User authentication management
- `healthData`: Health metrics tracking
- `formatters`: Date/time/number formatting
- `notifications`: Alert notifications system

## 🔐 Security Notes

**Important**: This is a frontend demo application:
- Passwords stored in localStorage (NOT for production)
- No backend server integration
- User data persists in browser only
- Should implement backend authentication in production

## 📈 Future Enhancements

- Backend API integration
- Database for user data persistence
- Real health device integration (Fitbit, Apple Watch, etc.)
- Advanced analytics and charts
- Video workout tutorials
- Meal plan recommendations
- Social features (friend tracking, challenges)
- Mobile app version
- Dark mode support
- Multi-language support

## � Color Scheme

- Primary (Forest Green): #16a34a
- Primary Light (Bright Green): #22c55e
- Secondary (Lime Green): #84cc16
- Accent (Soft Green): #4ade80
- Success (Teal): #10b981
- Danger (Red): #ef4444
- Light Background: #f0fdf4 (Natural light green)
- Text Dark: #1b4332 (Deep forest)
- Text Light: #40916c (Medium green)

## 📞 Support

For feature requests or bug reports, please create an issue or contact support.

---

**Version**: 1.0.0  
**Last Updated**: February 2026
=======
Problem Statement

Long explanations and answers are often difficult to read and time-consuming. Many users only need the **key information**, not the full text. ScaleDown solves this by intelligently compressing text while preserving its original meaning.

Features

- 🔹 Compresses long text into short summaries (1–4 lines)
- 🔹 Preserves the original meaning of the content
- 🔹 Simple and user-friendly design
- 🔹 Fast text processing
- 🔹 Before vs After comparison view (original vs compressed)

---

Tech Stack

- **Programming Language:** (mention your language – e.g., Java / Python / JavaScript)
- **Frontend:** (HTML / CSS / React – if applicable)
- **Backend / Logic:** Custom text compression logic
- **Version Control:** Git & GitHub

---

How It Works

1. User inputs long text
2. The system analyzes the content
3. Unnecessary or repetitive information is removed
4. A concise summary (1–4 lines) is generated as output
>>>>>>> 64593bb3338732677c16cbe973639fbfe7ddc6ee
