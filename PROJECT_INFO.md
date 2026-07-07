version: 2
project: RRYO Technologies - Lending Platform
created: 2024-01-01

## Key Files & Configurations

### Frontend
- **Config**: `Frontend/next.config.js`, `Frontend/tsconfig.json`
- **Styles**: `Frontend/styles/globals.css`, `Frontend/tailwind.config.js`
- **Entry Point**: `Frontend/app/layout.tsx`

### Backend
- **Entry Point**: `Backend/src/index.ts`
- **Database**: `Backend/prisma/schema.prisma`
- **Config**: `Backend/.env.example`
- **Routes**: `Backend/src/routes/*.ts`

### Infrastructure
- **Docker Compose**: `docker-compose.yml`
- **NGINX**: `nginx.conf`
- **CI/CD**: `.github/workflows/ci-cd.yml`

## Development Commands

### Backend
```bash
cd Backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

### Full Stack
```bash
docker-compose up -d
```

## Database Schema

100+ normalized tables including:
- Users, Roles, Permissions (auth)
- Customers, Addresses (customer info)
- Loans, LoanApplications, EMI, Payments
- KYC, Documents, BankAccounts
- Collections, AuditLogs, Notifications

## API Endpoints

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/customers` - Create customer
- `GET /api/v1/customers` - List customers
- `POST /api/v1/loans` - Create loan
- `GET /api/v1/loans` - List loans
- `POST /api/v1/loans/:id/approve` - Approve loan

## Performance Targets

- Lighthouse: 95+
- API Response: < 200ms
- Database Query: < 100ms
- Frontend Build: < 60s

## Security

- OWASP Top 10 compliant
- JWT authentication
- Rate limiting (100 req/15min)
- SQL injection prevention (Prisma ORM)
- XSS protection (React)
- CSRF tokens
- Helmet security headers

## Deployment

- Docker containerization
- GitHub Actions CI/CD
- PostgreSQL database
- Redis caching
- NGINX reverse proxy
- SSL/TLS encryption
