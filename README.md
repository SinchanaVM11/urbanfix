# UrbanFix AI 🚀

A production-ready, AI-powered smart-city web platform to solve real-world civic problems in real time.

## 🌟 Features
- **AI-Powered Reporting:** Upload an image, and AI detects the issue type, urgency, and exact GPS coordinates.
- **Real-Time Live Map:** An interactive Map tracking high, medium, and low urgency issues across the city.
- **Smart Dashboard:** Live tracking analytics, resolution charts, and total heatmaps.
- **Community Voting:** Vote on civic issues. 1 Vote = 1 User verification to prevent spam.
- **Real Authentication System:** JWT & OTP Email verification based auth with Bcrypt.
- **Admin Panel:** Fast ticketing flow for Authorities (Pending -> In Progress -> Resolved).

## 🛠 Tech Stack
- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS v4, Framer Motion
- **Backend:** Next.js Server Actions (Node.js), JWT, Nodemailer
- **Database:** MongoDB Atlas (Mongoose)
- **Media Uploads:** Cloudinary
- **Deployment:** Vercel

---

## 💻 Local Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd urbanfix
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Copy `.env.example` to `.env.local` and fill in your keys.
   ```bash
   cp .env.example .env.local
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deployment Guide (Vercel + MongoDB Atlas)

### 1. Database Setup (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a Free Cluster.
3. Under **Database Access**, create a user and password.
4. Under **Network Access**, allow access from anywhere `0.0.0.0/0`.
5. Get your connection string: `mongodb+srv://<username>:<password>@cluster0...`

### 2. Image Uploads (Cloudinary)
1. Go to [Cloudinary](https://cloudinary.com/).
2. Get your `Cloud Name`, `API Key`, and `API Secret`.
3. Add them to your environment variables.

### 3. Deploy to Vercel
1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Ready for production"
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com/new).
3. Import your GitHub repository.
4. **Crucial:** Add all variables from `.env.example` into the Vercel Environment Variables section!
5. Click **Deploy**.

---

## 🛡 Anti-Spam & Real User Features Implemented
- **Email Verification:** Users must verify their email with an OTP/Link before logging in.
- **Duplicate Vote Prevention:** Managed natively via MongoDB compound unique index `({ userId, issueId })`.
- **JWT HTTP-Only Cookies:** Prevents XSS attacks and secures session tokens.

*Note: For ReCAPTCHA and Socket.io scaling, add the respective provider keys and a custom Node.js websocket server on Render.*
