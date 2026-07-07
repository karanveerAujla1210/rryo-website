# RRYO Technologies - Frontend

Premium AI-powered Lending Platform Frontend built with Next.js 15, React 19, and TypeScript.

## Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion, GSAP
- **Forms**: React Hook Form + Zod
- **State Management**: Redux Toolkit
- **Data Fetching**: Axios, TanStack Query
- **Tables**: TanStack React Table
- **Charts**: Chart.js
- **3D**: Three.js with React Three Fiber

## Project Structure

```
src/
  ├── app/              # Next.js App Router
  ├── components/       # Reusable React components
  ├── pages/           # Page components
  ├── hooks/           # Custom React hooks
  ├── utils/           # Utility functions
  ├── services/        # API services
  ├── store/           # Redux store
  ├── types/           # TypeScript types
  ├── config/          # Configuration files
  └── styles/          # Global styles
```

## Installation

```bash
npm install
```

## Environment Setup

Copy `.env.local` and update with your configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_id_here
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=your_id_here
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Building

```bash
npm run build
npm start
```

## Features

- ✨ Premium UI with glassmorphism and animations
- 🚀 Server-side rendering (SSR)
- 📊 Real-time data with WebSockets
- 🔐 Secure JWT authentication
- 📱 Fully responsive design
- ♿ Accessibility compliant
- 🔍 SEO optimized
- ⚡ 95+ Lighthouse score

## License

Proprietary - RRYO Technologies
