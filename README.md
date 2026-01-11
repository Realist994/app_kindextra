# Kindextra 🏃

A modern, colorful, fully responsive fitness exercise booking platform built for Abuja, Nigeria.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?logo=tailwind-css)
![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28?logo=firebase)

## 🎯 Features

### For Users
- 📅 **Weekly Timetable** - Browse sessions Mon-Sat with color-coded types
- 🎨 **6 Session Types** - Jogging, Running, Road Walk, Yoga, Cardio, Strength
- 📍 **14 Abuja Locations** - Premium fitness spots across the city
- 🔐 **Authentication** - Email/password and Google OAuth
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🌙 **Dark Mode** - System-aware theme switching
- 📆 **Calendar Export** - Add sessions to Google/Apple Calendar
- 🏆 **Gamification** - Achievement badges for milestones
- 💬 **Messaging** - Real-time chat with admin support

### For Admins
- 📊 **Analytics Dashboard** - View stats, top sessions, peak hours
- ✅ **Booking Management** - Approve/decline with one click
- 👥 **User Management** - View and manage registered users
- 📢 **Announcements** - Broadcast messages to all users

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase account (optional for local development)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd kindextra

# Install dependencies
npm install

# Copy environment variables
cp env.example.txt .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Firebase Setup (Optional)

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password, Google)
3. Create a Firestore database
4. Copy your config to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

5. Deploy Firestore security rules:
```bash
firebase deploy --only firestore:rules
```

## 📁 Project Structure

```
kindextra/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/              # Admin dashboard
│   │   ├── booking/            # Booking flow
│   │   ├── dashboard/          # User dashboard
│   │   ├── login/              # Authentication
│   │   ├── register/
│   │   ├── timetable/
│   │   └── page.tsx            # Homepage
│   ├── components/
│   │   ├── layout/             # Navigation, Footer
│   │   ├── messaging/          # Chat components
│   │   ├── providers/          # Context providers
│   │   ├── timetable/          # Timetable components
│   │   └── ui/                 # Reusable UI components
│   ├── contexts/               # React contexts (Auth)
│   ├── lib/
│   │   ├── data/               # Static data (locations, sessions)
│   │   ├── firebase/           # Firebase config & services
│   │   └── utils.ts            # Utility functions
│   └── types/                  # TypeScript interfaces
├── firestore.rules             # Security rules
└── env.example.txt             # Environment template
```

## 🎨 Design System

### Color Palette
| Session Type | Color | Hex |
|--------------|-------|-----|
| 🏃 Jogging | Coral | `#FF6B6B` |
| 🏃‍♂️ Running | Teal | `#4ECDC4` |
| 🚶 Road Walk | Sky Blue | `#45B7D1` |
| 🧘 Yoga | Sage | `#96CEB4` |
| ❤️ Cardio | Orange | `#FF8C42` |
| 💪 Strength | Purple | `#9B59B6` |

### Components
- `Button` - Animated buttons with 6 variants
- `Input` - Form inputs with validation states
- `Card` - Content cards with hover effects
- `Modal` - Animated modals with spring physics
- `Toast` - Notification system (success/error/warning/info)
- `Badge` - Status and achievement badges
- `Skeleton` - Loading states

## 📍 Abuja Locations

Pre-configured fitness-friendly locations:

- **Asokoro**: Yakubu Gowon Crescent, Nelson Mandela Street
- **Maitama**: Aguiyi Ironsi Street, Maitama Hills
- **Wuse/Central**: Aminu Kano Crescent, Moshood Abiola Stadium
- **Garki**: Old Parade Ground, Ahmadu Bello Way
- **Jabi/Utako**: Jabi Lake Loop Road, Alex Ekwueme Street
- **Gwarinpa**: 1st Avenue, Setraco Road
- **Others**: Mpape Crushed Rock, Katampe Hill

## 🔐 Firestore Schema

| Collection | Purpose |
|------------|---------|
| `users` | User profiles, preferences, badges |
| `sessions` | Fitness session definitions |
| `bookings` | User session bookings |
| `waitlists` | Waitlist entries for full sessions |
| `messages` | Chat messages |
| `notifications` | User notifications |
| `admin_logs` | Admin activity logs |
| `analytics` | Daily statistics |

## 🛠️ Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with timetable |
| `/login` | User login |
| `/register` | User registration |
| `/timetable` | Full timetable view |
| `/booking/[id]` | Session booking |
| `/dashboard` | User dashboard |
| `/dashboard/bookings` | My bookings |
| `/dashboard/messages` | Messages |
| `/admin` | Admin dashboard |
| `/admin/bookings` | Manage bookings |

## 🔧 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State**: React Context + Zustand
- **Forms**: React Hook Form + Zod
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React

## 📝 License

MIT License - Feel free to use for personal or commercial projects.

---

Built with ❤️ in Abuja, Nigeria
