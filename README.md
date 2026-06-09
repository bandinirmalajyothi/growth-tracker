# growth-tracker
A shared personal &amp; professional growth tracker with daily, weekly, and long-term goals — built with React and Firebase

## Access the App
Access this app at: https://strong-peony-655244.netlify.app/
## Project Structure

This is a modern React component-based application built with Vite.

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Main application component
├── constants.js          # Shared constants and metadata
├── db.js                 # Firebase/localStorage utilities
├── styles.css            # Global styles
└── components/
    ├── Loading.jsx       # Loading state component
    ├── NameGate.jsx      # User name input component
    ├── Section.jsx       # Goal section component
    ├── GoalCard.jsx      # Individual goal card component
    └── Modal.jsx         # Add/edit goal modal component
```

## Development Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Features

- **Daily Goals**: Track today's two focus areas (Day 1, Day 2)
- **Timeframe Support**: Goals organized by Day, Week, Month, Quarter, Year, and 5+ year horizons
- **Categories**: Organize goals by Personal, Work, Health, Learning, Finance, and Relationships
- **Shared Workspace**: Real-time synchronization with Firebase Firestore (or localStorage fallback)
- **Goal Tracking**: Mark goals as complete, edit, and delete
- **Search & Filter**: Filter goals by category and search by title or notes
- **Progress Tracking**: Real-time completion percentage

## Configuration

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Add a web app and copy your config
4. Update the `firebaseConfig` in [src/db.js](src/db.js)
5. Create a Firestore database in test mode
6. The app uses localStorage as a fallback if Firebase isn't configured