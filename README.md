# FlexCore Gym Platform

A modern, full-stack web application for a premium fitness franchise. Built with Next.js 15 (App Router), TypeScript, Prisma (SQLite), and NextAuth.

## Features

- **Premium Design**: Built using pure vanilla CSS with a glassmorphism design system, smooth micro-animations, and vibrant gradients.
- **Authentication**: Secure credentials-based authentication with bcrypt hashing using NextAuth.
- **Gym Locator**: Filterable directory of 25+ seeded gym locations across major Indian cities.
- **Workout & Exercise Catalog**: Browse curated workout plans and a massive exercise library categorized by muscle groups.
- **Payments & Sandbox Simulator**: Dual-mode payment gateway using Razorpay integration. Use the custom Sandbox Simulator in development or switch to live keys for production.
- **Dashboard Workspace**: 
  - Interactive **Virtual Gym Card** displaying membership status and a scannable QR placeholder.
  - **Fitness Goals Tracker**: Set targets, track progress, and view dynamic SVG completion rings.
  - **Workout Logger**: Seamlessly log sets, reps, and weights to the database.
  - **Progress Tracker**: Visualize weight and body fat trends over time using Recharts.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: SQLite
- **ORM**: Prisma
- **Auth**: NextAuth.js (Credentials Provider)
- **Payments**: Razorpay
- **Styling**: Vanilla CSS / CSS Modules
- **Icons**: Lucide React
- **Charting**: Recharts

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your_secure_random_string"
   NEXTAUTH_URL="http://localhost:3000"
   
   # Razorpay Keys (Leave as default to trigger Sandbox Simulator)
   RAZORPAY_KEY_ID="rzp_test_yourkeyhere"
   RAZORPAY_KEY_SECRET="your_secret_here"
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
