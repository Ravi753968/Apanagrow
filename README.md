# ApnaGrow E-commerce Platform

Production-ready e-commerce platform for **ApnaGrow**, an Indian gardening & organic products store.

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma ORM
- JWT authentication (email/password)
- Razorpay payment gateway (test mode)
- Cloudinary for image storage

## Project Structure
```
app/
  (store)/
    products/
    cart/
    checkout/
    account/
    orders/
    login/
    register/
  admin/
  api/
  actions/
components/
  admin/
lib/
prisma/
```

## Setup Instructions
1. Install dependencies
   ```bash
   cd /path/to/ApnaGrow
   npm install
   ```
   The postinstall hook runs `prisma generate` automatically. If you need to run it manually:
   ```bash
   npm run prisma:generate
   ```
2. Configure environment variables
   ```bash
   cp .env.example .env
   ```
3. Run Prisma migrations and seed data
   ```bash
   npm run prisma:migrate
   npm run prisma:seed
   ```
4. Start development server
   ```bash
   npm run dev
   ```

## Seeded Admin Credentials
- **Email**: admin@apanagrow.com
- **Password**: Admin@123

## API Overview
- `/api/auth/register` - Sign up
- `/api/auth/login` - Login
- `/api/auth/logout` - Logout
- `/api/cart` - Cart CRUD
- `/api/checkout` - Create Razorpay order
- `/api/checkout/verify` - Verify Razorpay payment
- `/api/admin/products` - Product CRUD (admin)
- `/api/admin/orders/[id]` - Update order status (admin)
- `/api/upload` - Cloudinary upload (admin)

## Deployment
- Compatible with Vercel deployments. Ensure environment variables are set in Vercel dashboard.
