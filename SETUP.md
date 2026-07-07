A comprehensive lending technology platform built with cutting-edge technologies.

## 📋 Project Overview

This is the complete RRYO Technologies lending platform, featuring:

- **Frontend**: Next.js 15 with React 19 & TypeScript
- **Backend**: Node.js + Express with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: Docker, NGINX, GitHub Actions

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/rryo/rryo-platform.git
cd RRYO

# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend npm run prisma:migrate

# Access applications
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001
# API Docs: http://localhost:3001/api
```

### Local Development

```bash
# Backend
cd Backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev

# Frontend (in another terminal)
cd Frontend
npm install
npm run dev
```

## 📁 Project Structure

```
RRYO/
├── Frontend/          # Next.js application
│   ├── app/          # App Router pages
│   ├── components/   # React components
│   ├── styles/       # Global styles & Tailwind
│   └── package.json
│
├── Backend/          # Express.js API
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── repositories/  # Data access
│   │   ├── middlewares/   # Express middleware
│   │   ├── routes/        # API endpoints
│   │   ├── validators/    # Input validation
│   │   └── config/        # Configuration
│   ├── prisma/       # Database schema
│   └── package.json
│
├── docker-compose.yml    # Local development setup
├── nginx.conf           # NGINX configuration
├── .github/workflows/   # CI/CD pipeline
└── docs/               # Documentation
```

## 🔑 Key Features

### Lending Platform
- Loan Origination System (LOS)
- Loan Management System (LMS)
- Digital KYC
- AI-Powered Underwriting
- Automated Collections

### Technical
- JWT + OAuth Authentication
- Role-Based Access Control (RBAC)
- Real-time WebSocket notifications
- Redis caching
- Comprehensive audit logging
- Rate limiting & DDoS protection

### Frontend
- Premium UI with glassmorphism
- Server-side rendering (SSR)
- Dark mode support
- Framer Motion & GSAP animations
- Responsive design
- 95+ Lighthouse score

### Security
- OWASP Top 10 compliant
- SQL injection prevention (Prisma ORM)
- XSS protection
- CSRF protection
- Helmet security headers
- Input validation (Zod)

## 📚 Documentation

- [README.md](./README.md) - Complete project documentation
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines
- [CHANGELOG.md](./CHANGELOG.md) - Version history
- [PROJECT_INFO.md](./PROJECT_INFO.md) - Project conventions

## 🔐 Environment Setup

### Backend (.env.local)
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/rryo_dev
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

## 🧪 Testing

```bash
# Backend tests
cd Backend
npm test
npm run test:watch

# Frontend tests
cd Frontend
npm test
```

## 🚢 Deployment

### Docker
```bash
docker build -t rryo-backend:latest ./Backend
docker build -t rryo-frontend:latest ./Frontend
docker run -p 3001:3001 rryo-backend:latest
docker run -p 3000:3000 rryo-frontend:latest
```

### Cloud Platforms
- AWS (ECS/Fargate)
- Vercel (Frontend)
- Railway
- Docker Hub

## 📊 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh-token` - Refresh JWT
- `POST /api/v1/auth/logout` - Logout user

### Customers
- `GET /api/v1/customers` - List customers
- `POST /api/v1/customers` - Create customer
- `GET /api/v1/customers/:id` - Get customer
- `PUT /api/v1/customers/:id` - Update customer
- `DELETE /api/v1/customers/:id` - Delete customer

### Loans
- `GET /api/v1/loans` - List loans
- `POST /api/v1/loans` - Create loan
- `GET /api/v1/loans/:id` - Get loan
- `POST /api/v1/loans/:id/approve` - Approve loan
- `POST /api/v1/loans/:id/reject` - Reject loan
- `POST /api/v1/loans/:id/disburse` - Disburse loan

## 🛠️ Tech Stack

**Frontend**: Next.js • React • TypeScript • TailwindCSS • Framer Motion • GSAP
**Backend**: Node.js • Express • PostgreSQL • Prisma • Redis • Bull Queue
**Infrastructure**: Docker • NGINX • GitHub Actions • AWS/Vercel

## 📝 Demo Credentials

```
Email: admin@demo.rryo.com
Password: Demo@1234567
```

## 🤝 Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is proprietary software owned by RRYO Technologies. All rights reserved.

## 📞 Support

- Documentation: https://docs.rryo.com
- Email: support@rryo.com
- Issues: GitHub Issues

---

<div align="center">

**RRYO Technologies - Transforming Lending with AI**

*Approve loans in under 5 minutes*

</div>
