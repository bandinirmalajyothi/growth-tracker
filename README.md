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

## Local Setup

### Prerequisites

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for version control) — [Download](https://git-scm.com/)

### Installation & Running Locally

1. **Clone or navigate to the project:**
```bash
cd growth-tracker
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open in your browser:**
   - The terminal will show a local URL (typically `http://localhost:3000/`)
   - Copy and paste it into your browser
   - The app will open with hot reload enabled

5. **Enter your name** when prompted to start using the tracker

### Development Commands

- **Start dev server:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`

### Stop the Server

Press `Ctrl+C` in the terminal where the dev server is running.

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