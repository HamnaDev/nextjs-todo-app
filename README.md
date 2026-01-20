# Todo Web App

A full-stack Todo application built with Next.js 16 (App Router), Redux Toolkit, and MongoDB.

## Features

- **Authentication**: User signup and login with JWT (Access + Refresh tokens) stored in HTTP-only cookies.
- **Todo Management**: Create, Read, Update, Delete (CRUD) todos.
- **Image Support**: Upload images with your todos (stored as Base64).
- **State Management**: Redux Toolkit for global state (Auth + Todos).
- **Responsive Design**: Styled with Tailwind CSS for mobile and desktop.
- **Route Protection**: Middleware ensures only authenticated users can access the dashboard.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Redux Toolkit
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT + bcryptjs
- **Notifications**: React-Toastify

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB installed locally or a MongoDB Atlas URI

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env.local` file in the root directory (already created for you):
   ```
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_ACCESS_SECRET=your-secret-key
   JWT_REFRESH_SECRET=your-refresh-secret-key
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add the **Environment Variables** in Vercel project settings:
   - `MONGODB_URI` (Use a cloud database like MongoDB Atlas)
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `NEXT_PUBLIC_API_URL` (Set to your Vercel deployment URL)
4. Deploy!

## API Routes

- `POST /api/auth/signup` - Create a new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - Logout
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a todo
- `PUT /api/todos/[id]` - Update a todo
- `DELETE /api/todos/[id]` - Delete a todo
- `PATCH /api/todos/[id]` - Toggle todo status
