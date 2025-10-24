# 📅 Modern Calendar Application

A beautiful, full-featured calendar application built with Next.js, Firebase Authentication, and modern UI design. Features Google Calendar-like interface with user-specific event management.

## ✨ Features

### 🔐 Authentication
- **Firebase Authentication** with Email/Password and Google Sign-in
- **Protected Routes** - Unauthenticated users cannot access calendar
- **User-specific Data** - Each user has isolated event storage
- **Automatic Cleanup** - Events cleared on logout

### 📅 Calendar Interface
- **Multiple Views**: Month, Week, and Day views
- **Interactive Events**: Click to create, edit, or delete events
- **Color-coded Events**: 8 beautiful color options
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Smart Navigation**: Easy date navigation with "Today" button

### 🎯 Event Management
- **Create Events**: Click any date to add events
- **Edit Events**: Click existing events to modify
- **Delete Events**: Remove events with confirmation
- **Time Selection**: Precise datetime selection with minute accuracy
- **Event List**: View all events in chronological order
- **Persistent Storage**: Events saved in localStorage per user

### 🎨 Modern UI/UX
- **Clean Design**: Minimalist, professional interface
- **Smooth Animations**: Hover effects and transitions
- **Beautiful Typography**: Inter font for excellent readability
- **Consistent Styling**: Unified design system throughout
- **Mobile-First**: Responsive design for all screen sizes

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (required for Next.js 16)
- Firebase project with Authentication enabled

### Installation

1. **Clone and Install**
   ```bash
   cd frontend
   npm install
   ```

2. **Environment Setup**
   Create `.env.local` file with Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

3. **Firebase Configuration**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication → Sign-in method
   - Enable Email/Password and Google authentication
   - Get your config values from Project Settings

4. **Run the Application**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
frontend/
├── app/                          # Next.js App Router
│   ├── auth/page.tsx            # Authentication page
│   ├── calendar/page.tsx        # Main calendar page
│   ├── events/page.tsx          # Events list page
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Home page (redirects)
├── components/
│   ├── auth/                    # Authentication components
│   │   ├── LoginForm.tsx        # Login form with validation
│   │   └── SignupForm.tsx       # Signup form with validation
│   ├── calendar/                # Calendar components
│   │   ├── CalendarHeader.tsx   # Navigation and controls
│   │   ├── MonthView.tsx        # Month calendar view
│   │   ├── WeekView.tsx         # Week calendar view
│   │   ├── DayView.tsx          # Day calendar view
│   │   └── EventForm.tsx        # Event creation/editing modal
│   └── ProtectedRoute.tsx       # Route protection component
├── contexts/
│   ├── AuthContext.tsx         # Authentication state management
│   └── EventContext.tsx        # Event state management
├── hooks/
│   └── useAuthEvents.ts        # Auth-Event integration hook
├── lib/
│   └── firebase.ts            # Firebase configuration
├── types/
│   └── event.ts                # TypeScript type definitions
└── utils/
    └── storage.ts              # localStorage utilities
```

## 🔧 Technical Implementation

### Authentication Flow
1. **User visits app** → Redirected to `/auth` if not logged in
2. **User signs in** → Redirected to `/calendar`
3. **User logs out** → Events cleared, redirected to `/auth`
4. **User switches** → Events isolated per user

### Event Storage
- **User-specific keys**: `calendar-events-${userId}`
- **Automatic cleanup**: Events cleared on logout
- **Persistent storage**: Events survive browser refresh
- **No data leakage**: Complete isolation between users

### State Management
- **AuthContext**: User authentication state
- **EventContext**: Event CRUD operations
- **useAuthEvents**: Integration between auth and events
- **Protected Routes**: Secure access control

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Event Colors**: 8 predefined colors for events

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Sizes**: Responsive scaling (text-sm to text-2xl)

### Components
- **Buttons**: Rounded corners, hover effects, consistent padding
- **Forms**: Clean inputs with focus states
- **Modals**: Overlay with backdrop blur
- **Cards**: Subtle shadows and borders

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

### Mobile Optimizations
- **Touch-friendly**: Larger tap targets
- **Collapsible navigation**: Space-efficient header
- **Swipe gestures**: Natural mobile interactions
- **Optimized forms**: Single-column layouts

## 🔒 Security Features

### Authentication
- **Firebase Security**: Industry-standard authentication
- **Protected Routes**: Server-side route protection
- **Session Management**: Automatic token refresh
- **User Isolation**: Complete data separation

### Data Protection
- **Local Storage**: User-specific data keys
- **Automatic Cleanup**: Data cleared on logout
- **No Cross-User Access**: Impossible data leakage
- **Input Validation**: Form validation with Zod

## 🚀 Performance Optimizations

### Loading
- **Lazy Loading**: Components loaded on demand
- **Code Splitting**: Automatic bundle optimization
- **Image Optimization**: Next.js automatic optimization
- **Font Loading**: Optimized Google Fonts loading

### Caching
- **Local Storage**: Persistent event storage
- **Memory Management**: Efficient state updates
- **Re-render Optimization**: Minimal unnecessary renders
- **Bundle Size**: Optimized dependencies

## 🧪 Testing & Quality

### Code Quality
- **TypeScript**: Full type safety
- **ESLint**: Code quality enforcement
- **Prettier**: Consistent code formatting
- **Error Handling**: Comprehensive error management

### User Experience
- **Loading States**: Smooth loading indicators
- **Error Messages**: Clear user feedback
- **Form Validation**: Real-time validation
- **Accessibility**: Keyboard navigation support

## 📈 Future Enhancements

### Planned Features
- **Event Categories**: Organize events by type
- **Recurring Events**: Repeat events automatically
- **Event Sharing**: Share events with other users
- **Calendar Export**: Export to iCal/Google Calendar
- **Dark Mode**: Theme switching capability
- **Notifications**: Browser notification support

### Technical Improvements
- **Database Integration**: Move from localStorage to database
- **Real-time Sync**: Live updates across devices
- **Offline Support**: PWA capabilities
- **Performance**: Further optimization opportunities

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Standards
- **TypeScript**: Use strict typing
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS classes
- **Testing**: Write tests for new features

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Next.js** - React framework
- **Firebase** - Authentication service
- **Tailwind CSS** - Styling framework
- **Lucide React** - Icon library
- **Date-fns** - Date manipulation
- **React Hook Form** - Form management
- **Zod** - Schema validation

---

**Built with ❤️ using NEXT+React web technologies**
