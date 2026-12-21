Eventful — Discover and Manage Events in Nigeria

Eventful is a full-stack event discovery and management platform built to make it easier for people to discover events, purchase tickets, and manage event attendance.

The platform supports two types of users: Creators, who organise and manage events, and Eventees, who discover events, purchase tickets, and attend events.

Table of Contents

- "Project Overview" (#project-overview)
- "Objectives" (#objectives)
- "User Roles" (#user-roles)
- "Features" (#features)
- "Technology Stack" (#technology-stack)
- "How the System Works" (#how-the-system-works)
- "Project Structure" (#project-structure)
- "Getting Started" (#getting-started)
- "Environment Variables" (#environment-variables)
- "Running the Application" (#running-the-application)
- "API Documentation" (#api-documentation)
- "Deployment" (#deployment)
- "Security" (#security)
- "Author" (#author)

Project Overview

Eventful was developed as a full-stack web application that connects event organisers with people interested in attending events.

The platform provides an organised way to publish events, manage ticket purchases, validate attendance, send reminders, and monitor event performance.

It consists of a React frontend and a Node.js/Express backend, with MongoDB for data storage and Redis for caching and supporting scheduled operations.

Objectives

The main objectives of Eventful are to:

1. Provide a platform where users can discover upcoming events.
2. Allow event creators to publish and manage their events.
3. Provide secure user authentication and role-based access control.
4. Enable event attendees to purchase tickets online.
5. Generate unique QR codes for confirmed tickets.
6. Allow event organisers to validate tickets at event entrances.
7. Provide reminders and notifications for relevant events.
8. Give creators access to event and ticket analytics.

User Roles

1. Creator

A Creator is a registered user who organises events.

Creators can:

- Create and publish events.
- Edit and manage their own events.
- Cancel events.
- View event orders and attendees.
- Validate attendee tickets.
- Monitor event performance and revenue.
- Manage event reminders and notifications.

2. Eventee

An Eventee is a registered user who discovers and attends events.

Eventees can:

- Browse published events.
- View event details.
- Purchase event tickets.
- Access their purchased tickets.
- View ticket QR codes.
- Receive event reminders and notifications.
- Share event links.

Features

Authentication and Authorization

- User registration and login.
- Password hashing.
- JWT-based authentication.
- Role-based access for Creators and Eventees.
- Protected routes and resources.

Event Management

- Create, edit, publish, and cancel events.
- View event details.
- Event categories and locations.
- Event listing and discovery.
- Event capacity and ticket pricing.

Ticketing and Payments

- Online payment integration using Paystack.
- Server-side payment verification.
- Ticket confirmation after successful payment.
- Unique ticket codes.
- QR code generation for confirmed tickets.

QR Code Attendance Verification

- Creators can validate tickets.
- Confirmed tickets can be marked as used.
- Previously used tickets cannot be validated again.
- Attendance verification is restricted to authorised creators.

Reminders and Notifications

- Event reminders.
- Scheduled reminder processing.
- User notifications.
- Notification read and read-all functionality.

Analytics

- Event statistics.
- Ticket purchase information.
- Attendance information.
- Revenue information.

Performance and API Protection

- Redis-based caching.
- API rate limiting.
- API documentation using Swagger.

Technology Stack

Area| Technology
Frontend| React 19
Frontend language| TypeScript
Build tool| Vite
Styling| CSS
Icons| Lucide React
Backend| Node.js
Backend framework| Express 5
Backend language| TypeScript
Database| MongoDB
ODM| Mongoose
Authentication| JSON Web Tokens
Password security| bcryptjs
Payment processing| Paystack
QR code generation| qrcode
Caching| Upstash Redis
Scheduling| node-cron
API documentation| Swagger
Backend hosting| Render
Frontend hosting| Vercel

How the System Works

Eventful uses a client-server architecture.

Frontend

The frontend is responsible for the user interface and user interactions. It communicates with the backend through HTTP API requests.

Backend

The backend handles application logic, authentication, authorisation, event management, ticket purchases, payment verification, attendance validation, reminders, and notifications.

Database

MongoDB stores application data, including users, events, tickets, attendance-related information, reminders, and notifications.

Payment Process

1. An Eventee selects an event and initiates a ticket purchase.
2. The backend creates a pending ticket and requests a Paystack payment session.
3. The user completes payment through Paystack.
4. The backend verifies the payment directly with Paystack.
5. Once payment is confirmed, the ticket is confirmed and a unique QR code is generated.
6. The Eventee can access the ticket from their account.

Attendance Process

1. The attendee presents their ticket QR code.
2. The Creator validates the ticket.
3. The backend checks the ticket and its payment status.
4. A valid, unused ticket is marked as used.
5. A previously used or invalid ticket is rejected.

Project Structure

Eventful/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.ts
│
└── README.md

Getting Started

Prerequisites

Before running Eventful locally, install:

- Node.js (20.19 or newer).
- npm.
- MongoDB database.
- Upstash Redis account.
- Paystack account for payment integration.

1. Clone the Repository

git clone https://github.com/codewithsochima/Eventful.git

Navigate into the project:

cd Eventful

2. Install Backend Dependencies

cd backend
npm install

3. Install Frontend Dependencies

Open another terminal from the project root:

cd frontend
npm install

Environment Variables

Create a ".env" file inside the "backend" directory.

Add the following variables:

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PAYSTACK_SECRET_KEY=your_paystack_secret_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
FRONTEND_URL=http://localhost:5173

Replace the example values with your actual credentials.

For production, set "FRONTEND_URL" to your deployed frontend URL.

The frontend uses the "VITE_API_URL" environment variable in production to identify the backend API address.

Never commit actual secret keys or database credentials to GitHub.

Running the Application

Start the Backend

From the "backend" directory:

npm run dev

The backend runs locally on:

http://localhost:5000

Start the Frontend

From the "frontend" directory:

npm run dev

The frontend runs locally on:

http://localhost:5173

The frontend uses Vite's development proxy to communicate with the local backend.

API Documentation

Eventful provides API documentation through Swagger.

When the backend is running, visit:

http://localhost:5000/api-docs

The API is organised into the following major route groups:

Route| Purpose
"/api/auth"| Registration and login
"/api/users"| User profile management
"/api/events"| Event management and discovery
"/api/tickets"| Ticket purchases and verification
"/api/attendance"| Attendance validation
"/api/analytics"| Creator analytics
"/api/reminders"| Event reminders
"/api/notifications"| User notifications

Deployment

Eventful is deployed using separate hosting services for its frontend and backend.

Frontend — Vercel

The React application is deployed on Vercel.

Backend — Render

The Express API is deployed on Render.

Production backend:

https://eventful-backend-incc.onrender.com

Database and Supporting Services

- MongoDB Atlas provides the production database.
- Upstash Redis provides Redis services.
- Paystack handles payment processing.

Production environment variables are configured through the respective hosting platforms.

Security

Eventful includes several security measures:

- Password hashing before storage.
- JWT-based authentication.
- Role-based access control.
- Protected API endpoints.
- Server-side payment verification.
- Ticket ownership and status validation.
- API rate limiting.
- Protection against duplicate ticket usage.

Author

Amarah Sochima

GitHub: https://github.com/codewithsochima

---

Conclusion

Eventful demonstrates the development of a full-stack event discovery and management platform, integrating frontend development, backend API development, database management, payment processing, QR code ticketing, authentication, and deployment.

The project brings event organisers and attendees together through a single platform, making event discovery, ticket management, and attendance verification easier and more organised.