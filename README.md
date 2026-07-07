<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
=======
# RRYO Technologies - Premium Lending Platform

<div align="center">

**AI-Powered Loan Origination & Management System**

Approve loans in under 5 minutes for Banks, NBFCs, and FinTechs

[Live Demo](#) • [Documentation](./docs) • [API Docs](#) • [Support](#)

</div>

## 🚀 Overview

RRYO Technologies is building the next-generation lending platform with AI-powered automation. Our mission is to help financial institutions approve customer loans within 5 minutes through intelligent automation of onboarding, KYC, underwriting, and approval processes.

### Key Highlights

- ⚡ **Lightning Fast**: Approve loans in under 5 minutes
- 🤖 **AI-Powered**: Intelligent decision engine for instant approvals
- 🏦 **Enterprise-Grade**: Built for Banks, NBFCs, and FinTechs
- 🔐 **Secure**: Bank-grade security with OWASP compliance
- 📊 **Analytics**: Real-time insights and predictive analytics
- 🎨 **Premium UX**: Modern, responsive, and accessible interface

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Lending Products

- **Loan Origination System (LOS)** - End-to-end loan application management
- **Loan Management System (LMS)** - Complete loan lifecycle management
- **Digital KYC** - AI-powered customer verification
- **OCR & Document Processing** - Automated document verification
- **Bank Statement Analysis** - AI-driven financial analysis
- **Credit Decision Engine** - Intelligent loan approval
- **Collections Platform** - Smart collection management

### Technical Features

- JWT + OAuth authentication
- Role-based access control (RBAC)
- Real-time WebSocket notifications
- REST & GraphQL APIs
- Comprehensive audit logging
- Rate limiting & DDoS protection
- Redis caching
- Task queue system
- File storage (AWS S3 & Cloudinary)
- Full-text search capabilities

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 + React 19
- **Language**: TypeScript
- **Styling**: TailwindCSS + Glassmorphism
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion + GSAP
- **Forms**: React Hook Form + Zod
- **State**: Redux Toolkit
- **Data Fetching**: TanStack Query + Axios
- **Charts**: Chart.js + React ChartJS 2
- **3D**: Three.js + React Three Fiber

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Cache**: Redis
- **Authentication**: JWT + bcryptjs
- **Validation**: Zod
- **Logging**: Winston
- **Queue**: Bull Queue
- **Testing**: Jest

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **Orchestration**: Kubernetes ready
- **CI/CD**: GitHub Actions
- **Reverse Proxy**: NGINX
- **Deployment**: AWS, Vercel, Railway, Docker
- **SSL/TLS**: Certbot with Let's Encrypt

## 📁 Project Structure

```
RRYO/
├── Frontend/                 # Next.js 15 Frontend Application
│   ├── app/                 # App Router pages
│   ├── components/          # Reusable React components
│   ├── styles/              # Global CSS & Tailwind
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API service layer
│   ├── store/               # Redux store
│   ├── types/               # TypeScript types
│   ├── utils/               # Helper utilities
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── Dockerfile
│
├── Backend/                 # Express.js Backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── middlewares/     # Express middleware
│   │   ├── routes/          # API endpoints
│   │   ├── validators/      # Input validation
│   │   ├── config/          # Configuration
│   │   ├── utils/           # Utilities
│   │   ├── types/           # TypeScript types
│   │   └── index.ts         # Entry point
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── README.md
│
├── docker-compose.yml       # Local development setup
├── nginx.conf              # NGINX reverse proxy config
├── .github/
│   └── workflows/
│       └── ci-cd.yml       # GitHub Actions pipeline
├── docs/                    # Documentation
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ or Docker
- PostgreSQL 16+ (or use Docker)
- Redis (or use Docker)
- npm or yarn

### Quick Start with Docker Compose

```bash
# Clone repository
git clone https://github.com/rryo/rryo-platform.git
cd RRYO

# Start all services
docker-compose up -d

# Run database migrations
docker-compose exec backend npm run prisma:migrate

# Access applications
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001/api
# NGINX: https://localhost (after SSL setup)
```

### Local Development Setup

#### Backend Setup

```bash
cd Backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (optional)
npm run prisma:seed

# Start development server
npm run dev
```

#### Frontend Setup

```bash
cd Frontend

# Install dependencies
npm install

# Setup environment
cp .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for Frontend and [http://localhost:3001](http://localhost:3001) for Backend API.

## 💻 Development

### Available Scripts

#### Backend

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run prisma:migrate    # Run database migrations
npm run prisma:generate   # Generate Prisma Client
npm run prisma:seed       # Seed database
```

#### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter
npm run type-check   # TypeScript type checking
```

### Code Style

- **Linter**: ESLint
- **Formatter**: Prettier (integrated with ESLint)
- **Type Checking**: TypeScript strict mode
- **Pre-commit Hooks**: Husky + lint-staged (to be configured)

## 🔐 Security

The platform implements comprehensive security measures:

- ✅ OWASP Top 10 protection
- ✅ SQL injection prevention (Prisma ORM)
- ✅ XSS protection (React + CSP headers)
- ✅ CSRF protection (tokens)
- ✅ Rate limiting (10-100 req/s configurable)
- ✅ Helmet security headers
- ✅ JWT token rotation
- ✅ Bcryptjs password hashing
- ✅ Encrypted sensitive data
- ✅ SSL/TLS encryption
- ✅ Input validation (Zod)
- ✅ Output encoding
- ✅ Audit logging
- ✅ Session management

## 📊 Performance

Target Lighthouse Scores:
- Performance: 95+
- Accessibility: 90+
- Best Practices: 95+
- SEO: 100

Implemented optimizations:
- Server-side rendering (SSR)
- Static site generation (SSG)
- Image optimization
- Code splitting
- Lazy loading
- Caching strategies (Redis, browser cache)
- CDN ready
- Gzip compression
- Database query optimization

## 📚 API Documentation

### Swagger/OpenAPI

Access API documentation at:
```
http://localhost:3001/api/docs
```

### REST API Endpoints

#### Authentication
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh-token
POST   /api/v1/auth/logout
POST   /api/v1/auth/verify-email
POST   /api/v1/auth/2fa/setup
POST   /api/v1/auth/2fa/verify
```

#### Customers
```
POST   /api/v1/customers
GET    /api/v1/customers
GET    /api/v1/customers/:id
PUT    /api/v1/customers/:id
DELETE /api/v1/customers/:id
```

#### Loans
```
POST   /api/v1/loans
GET    /api/v1/loans
GET    /api/v1/loans/:id
PUT    /api/v1/loans/:id
POST   /api/v1/loans/:id/approve
POST   /api/v1/loans/:id/reject
POST   /api/v1/loans/:id/disburse
```

#### KYC
```
POST   /api/v1/kyc
GET    /api/v1/kyc/:customerId
PUT    /api/v1/kyc/:id/verify
POST   /api/v1/kyc/:id/documents
```

### GraphQL API

GraphQL endpoint available at:
```
POST /api/v1/graphql
```

## 🐳 Deployment

### Docker Deployment

```bash
# Build images
docker build -t rryo-backend:latest ./Backend
docker build -t rryo-frontend:latest ./Frontend

# Run containers
docker run -p 3001:3001 rryo-backend:latest
docker run -p 3000:3000 rryo-frontend:latest
```

### Cloud Deployment

#### AWS (ECS/Fargate)
```bash
# Configure AWS credentials and push to ECR
aws ecr create-repository --repository-name rryo-backend
docker tag rryo-backend:latest <account>.dkr.ecr.<region>.amazonaws.com/rryo-backend:latest
docker push <account>.dkr.ecr.<region>.amazonaws.com/rryo-backend:latest
```

#### Vercel (Frontend)
```bash
# Deploy to Vercel
npm i -g vercel
vercel --prod
```

#### Railway
```bash
# Deploy via Railway CLI
railway login
railway up
```

### Production Checklist

- [ ] Set all environment variables
- [ ] Configure SSL/TLS certificates
- [ ] Set up database backups
- [ ] Configure Redis persistence
- [ ] Enable monitoring & logging
- [ ] Set up alerting
- [ ] Configure CDN
- [ ] Enable WAF
- [ ] Set up rate limiting
- [ ] Configure auto-scaling
- [ ] Run security audit
- [ ] Load testing
- [ ] Penetration testing

## 🧪 Testing

### Backend Tests

```bash
cd Backend
npm test                    # Run all tests
npm run test:watch        # Run tests in watch mode
```

### Frontend Tests

```bash
cd Frontend
npm test                    # Run all tests (to be configured)
npm run test:watch        # Run tests in watch mode
```

## 📖 Documentation

- [Frontend Architecture](./docs/frontend/README.md)
- [Backend Architecture](./docs/backend/README.md)
- [Database Schema](./docs/database/schema.md)
- [API Documentation](./docs/api/README.md)
- [Deployment Guide](./docs/deployment/README.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) first.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software owned by RRYO Technologies. All rights reserved.

## 📞 Support

- **Documentation**: https://docs.rryo.com
- **Email**: support@rryo.com
- **Live Chat**: https://rryo.com/chat
- **Issues**: GitHub Issues

## 🙏 Acknowledgments

Built with cutting-edge technologies including Next.js, React, Express, PostgreSQL, and inspired by leading platforms like Stripe, Razorpay, and Salesforce.

---

<div align="center">

**RRYO Technologies - Transforming Lending with AI**

*Approve loans in under 5 minutes*

[Website](https://rryo.com) • [Twitter](https://twitter.com/rryo) • [LinkedIn](https://linkedin.com/company/rryo)

</div>
>>>>>>> 9e425f2a18654c3e0acd9c892595153d5b4fda25
