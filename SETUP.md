# Note-Taking App with Firebase Authentication

A modern note-taking application built with React, Vite, and Firebase Authentication.

## Features

- **User Authentication**: Register and login with email/password using Firebase
- **Create Notes**: Add notes with title and content
- **Edit Notes**: Update existing notes
- **Delete Notes**: Remove notes with confirmation
- **Local Storage**: Notes are stored in browser's local storage (per user)
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
src/
├── pages/
│   ├── Register.jsx      # Registration page
│   ├── Login.jsx         # Login page
│   ├── Home.jsx          # Home/Notes page
│   ├── Auth.css          # Styles for auth pages
│   └── Home.css          # Styles for home page
├── firebase.config.js    # Firebase configuration
├── App.jsx               # Main app component with routing
├── App.css               # App styles
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Setup Instructions

### 1. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Email/Password authentication in Firebase Console
4. Get your Firebase config credentials
5. Update `src/firebase.config.js` with your credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Pages Overview

### Registration Page
- **Fields**: Full Name, Username, Email, Password
- **Button**: Sign Up
- **Link**: Navigate to Login page if already have account

### Login Page
- **Fields**: Email, Password
- **Button**: Login
- **Link**: Navigate to Registration page if don't have account

### Home Page (Notes)
- **Left Section**: Create/Edit notes with title and content
- **Right Section**: View all notes with create date and update date
- **Actions**: Edit and Delete buttons for each note
- **Logout**: Button to logout and return to login page

## How It Works

1. **Registration**: User signs up with email and password. Firebase creates a new user account.
2. **Login**: User logs in with email and password. On successful authentication, redirects to home page.
3. **Protected Route**: Home page checks if user is authenticated. If not, redirects to login.
4. **Notes Storage**: Notes are stored in browser's local storage under `notes_${userId}`.
5. **Logout**: Clears the session and redirects to login page.

## Technologies Used

- **React**: UI library
- **Vite**: Build tool
- **React Router DOM**: Client-side routing
- **Firebase Auth**: User authentication
- **Local Storage**: Note persistence

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Notes

- Notes are stored per user in local storage
- To persist notes to Firestore database, modify `Home.jsx` to use Firestore API
- Currently supports Basic authentication with email/password
- You can extend with Google Sign-in or other providers

## Future Enhancements

- Firestore database integration for cloud storage
- Note categories/tags
- Search functionality
- Note sharing
- Dark mode
- Export notes as PDF
