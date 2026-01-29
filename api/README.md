# Beauty App Backend API

NestJS backend API for the Beauty Pro mobile application.

## Features

- 🔐 JWT Authentication
- 📅 Bookings Management
- 💰 Invoices & Payments
- 🛍️ Service Catalog
- 👥 Client Management
- 📊 User Profile Management

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **class-validator** - DTO validation

## Installation

1. Install dependencies:
```bash
cd backend
yarn install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Start PostgreSQL database (using Docker):
```bash
docker run --name beautyapp-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=beautyapp -p 5432:5432 -d postgres
```

4. Run the application:
```bash
# Development
yarn start:dev

# Production
yarn build
yarn start:prod
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings?date=2024-01-01` - Get bookings by date
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking by ID
- `PATCH /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Services (Catalog)
- `GET /api/services` - Get all services
- `GET /api/services?category=Hair` - Get services by category
- `POST /api/services` - Create service
- `GET /api/services/:id` - Get service by ID
- `PATCH /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Invoices
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create invoice
- `GET /api/invoices/:id` - Get invoice by ID
- `PATCH /api/invoices/:id` - Update invoice
- `POST /api/invoices/:id/send` - Send invoice
- `GET /api/invoices/:id/pdf` - Get invoice PDF

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments?invoiceId=xxx` - Get payments by invoice
- `POST /api/payments` - Create payment
- `GET /api/payments/:id` - Get payment by ID

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create client
- `GET /api/clients/:id` - Get client by ID
- `PATCH /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### User
- `GET /api/user` - Get current user
- `PATCH /api/user` - Update current user

## Database Schema

The application uses PostgreSQL with the following main entities:
- Users
- Clients
- Services
- Bookings
- Invoices
- InvoiceItems
- Payments

All entities are multi-tenant (scoped by userId).

## Authentication

All endpoints except `/api/auth/*` require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Development

```bash
# Watch mode
yarn start:dev

# Debug mode
yarn start:debug

# Run tests
yarn test

# Run e2e tests
yarn test:e2e
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Update database configuration
3. Set a strong `JWT_SECRET`
4. Build the application: `yarn build`
5. Run migrations: `yarn migration:run`
6. Start: `yarn start:prod`

## Next Steps

- [ ] Add email service for sending invoices
- [ ] Implement PDF generation for invoices
- [ ] Add file upload for service images
- [ ] Add pagination to list endpoints
- [ ] Add filtering and sorting
- [ ] Implement invoice overdue detection
- [ ] Add payment gateway integration
- [ ] Add analytics endpoints

