# NGO Registration & Donation Management System

A production-grade full-stack platform for NGO event registrations and transparent PayPal donation management.

## Features

- **User Authentication**: Firebase Auth with email/password and Google sign-in
- **Event Registration**: Users can register for NGO campaigns and events
- **Donation Management**: Secure PayPal Sandbox integration with transparent tracking
- **Admin Dashboard**: Comprehensive analytics and management tools
- **Role-based Access**: Automatic user/admin role assignment and redirects
- **Glassmorphism UI**: Modern dark mode with NSS-inspired navy blue + red theme
- **Real-time Status**: Track donation status (PENDING, SUCCESS, FAILED)

## Tech Stack

### Frontend
- Next.js 14 (App Router) + TypeScript
- TailwindCSS + ShadCN UI
- Framer Motion animations
- Firebase Authentication

### Backend
- Node.js + Express.js + TypeScript
- MongoDB + Mongoose
- Firebase Admin SDK
- PayPal Checkout SDK

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MongoDB instance (local or cloud)
- Firebase project
- PayPal Sandbox account

### 1. Clone and Install

\`\`\`bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
\`\`\`

### 2. Environment Variables

Create \`.env.local\` in root directory:

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_API_URL=http://localhost:4000
\`\`\`

Create \`.env\` in \`server/\` directory:

\`\`\`env
MONGODB_URI=mongodb://localhost:27017/ngo-management
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your_project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"
PAYPAL_CLIENT_ID=your_paypal_sandbox_client_id
PAYPAL_SECRET=your_paypal_sandbox_secret
PAYPAL_BASE_URL=https://api-m.sandbox.paypal.com
PORT=4000
FRONTEND_URL=http://localhost:3000
\`\`\`

### 3. Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Email/Password and Google authentication
3. Download service account key (Project Settings → Service Accounts)
4. Add credentials to \`.env\`

### 4. PayPal Sandbox Setup

1. Create developer account at https://developer.paypal.com
2. Create REST API app in Sandbox
3. Copy Client ID and Secret to \`.env\`

### 5. Seed Admin User

\`\`\`bash
cd server
npm run seed
\`\`\`

This creates an admin user. Update the firebaseUid in \`server/src/utils/seed.ts\` with your actual Firebase UID.

### 6. Run Development Servers

\`\`\`bash
# Terminal 1: Run backend
cd server
npm run dev

# Terminal 2: Run frontend
npm run dev
\`\`\`

Frontend: http://localhost:3000
Backend: http://localhost:4000

## API Documentation

### Authentication
- POST \`/api/auth/sync-user\` - Create/update user in MongoDB
- GET \`/api/user/me\` - Get current user

### Registrations
- POST \`/api/registrations\` - Create registration
- GET \`/api/registrations/me\` - Get user registrations
- GET \`/api/admin/registrations\` - Get all registrations (admin)
- PATCH \`/api/admin/registrations/:id\` - Update status (admin)

### Donations
- POST \`/api/donations/init\` - Initialize donation
- GET \`/api/donations/me\` - Get user donations
- GET \`/api/admin/donations\` - Get all donations (admin)
- GET \`/api/admin/analytics\` - Get analytics (admin)

### PayPal
- POST \`/api/paypal/create-order\` - Create PayPal order
- POST \`/api/paypal/capture-order\` - Capture payment
- POST \`/api/paypal/webhook\` - PayPal webhook handler

## Donation Flow

1. User initiates donation
2. Backend creates PENDING donation record
3. PayPal order created and approval URL returned
4. User redirects to PayPal for payment
5. User returns to app after approval
6. Backend captures order and updates status to SUCCESS/FAILED
7. Receipt displayed with transaction details

## Admin Features

- View total registrations and donations
- Approve/reject registrations
- Filter by campaign and status
- View donation analytics by date/campaign
- Export data to CSV

## Security Features

- Firebase token verification on all protected routes
- Rate limiting on donation endpoints
- Zod validation for all inputs
- Secure PayPal webhook signature verification
- MongoDB indexes for performance

## Deployment

### Frontend (Vercel)
\`\`\`bash
vercel deploy
\`\`\`

### Backend (Railway/Render)
1. Connect GitHub repository
2. Add environment variables
3. Deploy from main branch

## Testing Donation Flow

Use PayPal Sandbox credentials:
- Email: sb-buyer@personal.example.com
- Password: (from PayPal dashboard)

## License

MIT
