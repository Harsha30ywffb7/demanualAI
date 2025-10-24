# Calendar App Setup Instructions

## Environment Variables Required

Create a `.env.local` file in the frontend directory with the following Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication
   - Enable Google authentication
4. Get your Firebase config from Project Settings > General > Your apps
5. Add the configuration values to your `.env.local` file

## Running the Application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features

- ✅ Firebase Authentication (Email/Password + Google Sign-in)
- ✅ Google Calendar-like interface
- ✅ Month, Week, and Day views
- ✅ Create, edit, and delete events
- ✅ In-memory event storage with localStorage persistence
- ✅ Responsive design for mobile and desktop
- ✅ Modern UI with beautiful animations
- ✅ Protected routes

## Project Structure

```
frontend/
├── app/
│   ├── auth/page.tsx          # Authentication page
│   ├── calendar/page.tsx       # Main calendar page
│   ├── layout.tsx             # Root layout with providers
│   └── page.tsx                # Home page (redirects)
├── components/
│   ├── auth/                   # Authentication components
│   ├── calendar/               # Calendar components
│   └── ProtectedRoute.tsx      # Route protection
├── contexts/
│   ├── AuthContext.tsx        # Authentication context
│   └── EventContext.tsx        # Event management context
├── lib/
│   └── firebase.ts             # Firebase configuration
└── types/
    └── event.ts                # TypeScript types
```
