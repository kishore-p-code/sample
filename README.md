# SmartGrad Intelligence Student Performance System

A comprehensive web application for managing student performance with AI-powered insights.

## Features

- **Student Dashboard**: Attendance tracking, marks overview, subject-wise performance, assignment status, weak subject alerts
- **AI Performance Prediction**: Rank prediction and future exam score forecasting
- **Teacher Analytics Panel**: Class average analysis and topper tracking
- **Parent Portal**: Live marks updates and attendance alerts
- **AI Recommendations**: Personalized study plans
- **Smart Reports**: PDF report card generation
- **Authentication**: Login system for students, teachers, and parents

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Log in with any email/password and select your role.

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- Recharts for data visualization
- jsPDF for PDF generation

## Project Structure

- `app/` - Next.js app directory
- `app/components/` - Reusable UI components
- `app/context/` - React context for authentication
- `app/login/` - Login page
- `app/student/dashboard/` - Student dashboard
- `app/teacher/dashboard/` - Teacher dashboard (to be implemented)
- `app/parent/dashboard/` - Parent dashboard (to be implemented)
