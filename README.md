# 🛍️ Meesho AI Twin

> **AI-Powered Business Intelligence Platform for Meesho Sellers**

Meesho AI Twin is an AI-driven seller assistant that helps Meesho entrepreneurs make smarter business decisions using real-time analytics, AI-powered insights, inventory intelligence, and personalized recommendations. The platform acts as a digital business companion, enabling sellers to understand their store performance, optimize operations, and improve customer engagement.

---

# 🚀 Overview

Managing an online business involves tracking sales, inventory, product performance, customer interactions, and market trends. Many sellers struggle to make informed decisions due to scattered information and limited business insights.

Meesho AI Twin centralizes these operations into a single intelligent dashboard powered by Google Gemini AI and Supabase, helping sellers analyze their business, automate repetitive tasks, and discover growth opportunities.

---

# ✨ Features

### 📊 Seller Dashboard
- Real-time business overview
- Sales performance metrics
- Product insights
- Store statistics
- Interactive analytics

### 🤖 AI Seller Assistant
- AI-powered business recommendations
- Product optimization suggestions
- Smart business insights
- Personalized growth guidance

### 📦 Inventory Monitoring
- Inventory overview
- Product status tracking
- Stock monitoring
- Inventory health insights

### 📈 Sales Analytics
- Revenue analysis
- Product performance
- Business trends
- Visual charts and reports

### 📝 AI Product Content
- AI-generated product descriptions
- Listing improvement suggestions
- Better product presentation

### 💬 Customer Support Assistant
- AI-assisted customer responses
- Frequently asked question support
- Faster customer interaction

### 🔒 Secure Authentication
- User authentication
- Protected routes
- Secure session management using Supabase

---

# 🛠️ Tech Stack

## Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## UI Libraries

- Framer Motion
- Lucide React
- Recharts

## Forms & Validation

- React Hook Form
- Zod

## Backend

- Next.js App Router
- Server Components

## Database & Authentication

- Supabase
- Supabase SSR

## Artificial Intelligence

- Google Gemini API

## Utilities

- UUID

---

# 📁 Project Structure

```
meesho-ai-twin
│
├── app/                 # App Router pages
├── components/          # Reusable UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utilities & API clients
├── public/              # Static assets
├── supabase/            # Supabase configuration
├── types/               # TypeScript types
│
├── middleware.ts        # Route protection
├── next.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
├── postcss.config.js
├── eslint.config.js
├── .env.example
├── .env.local
└── README.md
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone <your-repository-url>
cd meesho-ai-twin
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env.local` file.

```env
NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

GEMINI_API_KEY=
```

Fill these values using your Supabase project and Google Gemini API credentials.

---

## Run the Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 📦 Build for Production

```bash
npm run build

npm start
```

---

# 📊 Project Workflow

```
Seller
      │
      ▼
Authentication (Supabase)
      │
      ▼
Dashboard
      │
      ├──────────► Sales Analytics
      │
      ├──────────► Inventory Monitoring
      │
      ├──────────► AI Seller Assistant
      │
      ├──────────► Product Insights
      │
      └──────────► Business Recommendations
                     │
                     ▼
                Google Gemini AI
```

---

# 📂 Important Directories

### `/app`

Contains all application pages built using the Next.js App Router.

### `/components`

Reusable UI components used throughout the application.

### `/hooks`

Custom React hooks.

### `/lib`

Shared utility functions, API helpers, and common logic.

### `/supabase`

Supabase client configuration and authentication setup.

### `/types`

Shared TypeScript interfaces and types.

---

# 🔐 Authentication

Authentication is powered by **Supabase Authentication**, providing secure login, session management, and protected application routes.

---

# 🤖 AI Integration

Google Gemini powers the AI features of Meesho AI Twin, enabling:

- Business recommendations
- Product content generation
- Business insights
- Intelligent seller assistance

---

# 📈 Analytics

The dashboard provides:

- Sales Overview
- Revenue Metrics
- Product Performance
- Inventory Insights
- Business Growth Indicators

---

# 🎯 Future Enhancements

- Advanced sales forecasting
- Competitor benchmarking
- Automated marketing campaigns
- Order management insights
- Business health score
- AI-powered demand prediction
- Notification center

---

# 👥 Target Users

- Meesho Sellers
- Small Business Owners
- Home Entrepreneurs
- Online Store Owners
- MSMEs

---

# 📄 License

This project is developed for educational and hackathon purposes.

---

# 🙌 Acknowledgements

Built using:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Google Gemini
- Recharts
- Framer Motion

---

## 🚀 Tagline

**Empowering Every Meesho Seller with an Intelligent AI Business Companion.**
